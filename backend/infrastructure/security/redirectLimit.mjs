//backend/infrastructure/security/redirect limit.mjs

import { validatePublicHost } from "./SSRFprevention.mjs";
import { validateContentType } from "./contentTypeValidation.mjs";
import { readHTML } from "./htmlSizeLimit.mjs";

const MAX_REDIRECTS = 5;
const TIMEOUT = 10000;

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
        if (
            currentURL.port &&
            !["80", "443"].includes(currentURL.port)
        ) {
            throw new Error("Port is not allowed");
        }

        await validatePublicHost(currentURL.hostname);

        const controller = new AbortController();

        const timer = setTimeout(() => {
            controller.abort(
                new Error("Website request timeout")
            );
        }, TIMEOUT);

        let response;

        try {

            response = await fetch(currentURL.href, {
                method: "GET",
                redirect: "manual",
                signal: controller.signal,

                headers: {
                    Accept: "text/html,application/xhtml+xml"
                }
            });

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


