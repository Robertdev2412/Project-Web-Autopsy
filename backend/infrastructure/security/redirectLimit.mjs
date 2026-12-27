//backend/infrastructure/security/redirect limit.mjs

import http from "node:http";
import https from "node:https";
import { Readable } from "node:stream";

import { resolvePublicHost } from "./SSRFprevention.mjs";
import { validateContentType } from "./contentTypeValidation.mjs";
import { readHTML } from "./htmlSizeLimit.mjs";

const MAX_REDIRECTS = 5;
const TIMEOUT = 10000;

function createPinnedLookup(resolvedAddress) {
    return (hostname, options, callback) => {
        if (typeof options === "function") {
            callback = options;
            options = {};
        }

        if (options?.all) {
            callback(null, [{
                address: resolvedAddress.address,
                family: resolvedAddress.family
            }]);
            return;
        }

        callback(null, resolvedAddress.address, resolvedAddress.family);
    };
}

function requestPinnedAddress(url, resolvedAddress, controller) {
    return new Promise((resolve, reject) => {
        const isHTTPS = url.protocol === "https:";
        const requestModule = isHTTPS ? https : http;

        const request = requestModule.request({
            hostname: url.hostname,
            port: url.port || (isHTTPS ? 443 : 80),
            method: "GET",
            path: `${url.pathname}${url.search}`,
            lookup: createPinnedLookup(resolvedAddress),
            headers: {
                Accept: "text/html,application/xhtml+xml",
                Host: url.host
            }
        }, (response) => {
            const status = response.statusCode ?? 0;

            resolve({
                status,
                ok: status >= 200 && status < 300,
                headers: new Headers(response.headers),
                body: Readable.toWeb(response)
            });
        });

        const abortRequest = () => {
            request.destroy(
                controller.signal.reason ||
                new Error("Website request aborted")
            );
        };

        controller.signal.addEventListener("abort", abortRequest, {
            once: true
        });

        request.once("error", reject);
        request.end();
    });
}

async function fetchPinned(url, resolvedHost, controller) {
    let lastError;

    for (const address of resolvedHost.addresses) {
        try {
            return await requestPinnedAddress(
                url,
                address,
                controller
            );
        } catch (error) {
            if (controller.signal.aborted) {
                throw error;
            }

            lastError = error;
        }
    }

    throw lastError || new Error("No public address available");
}

export async function fetchWithRedirectLimit(url) {

    let currentURL = new URL(url);

    

    for (let i = 0; i <= MAX_REDIRECTS; i++) {

        if (!["http:", "https:"].includes(currentURL.protocol)) {
            throw new Error("Invalid protocol");
        }

        if (currentURL.username || currentURL.password) {
            throw new Error("URL credentials are not allowed");
        }

        // Hanya izinkan port web standar.
             const allowedPort =
    currentURL.protocol === "http:" ? "80" : "443";

if (
    currentURL.port &&
    currentURL.port !== allowedPort
) {
    throw new Error("Port is not allowed");
}

        const resolvedHost = await resolvePublicHost(
            currentURL.hostname
        );

        const controller = new AbortController();

        const timer = setTimeout(() => {
            controller.abort(
                new Error("Website request timeout")
            );
        }, TIMEOUT);

        let response;

        try {

            response = await fetchPinned(
                currentURL,
                resolvedHost,
                controller
            );

            if (
                response.status >= 300 &&
                response.status < 400
            ) {

                const location = response.headers.get("location");

                await response.body?.cancel();

                if (!location || i === MAX_REDIRECTS) {
                    throw new Error("Redirect limit exceeded");
                }

                currentURL = new URL(location, currentURL);

                continue;
            }

            if (!response.ok) {
                await response.body?.cancel();

                throw new Error("Website request failed");
            }

            validateContentType(response);

            const html = await readHTML(response, 2 * 1024 * 1024);

            return {
                html,
                url: currentURL.href,
                status: response.status
            };

        } catch (error) {

            if (controller.signal.aborted) {
                await response?.body?.cancel().catch(() => {});

                throw new Error("Website request timeout");
            }

            throw error;

        } finally {
            clearTimeout(timer);
        }
    }

    throw new Error("Maximum redirects exceeded");
}


