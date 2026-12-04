//backend/infrastructure/security/redirect limit.mjs

import { validatePublicHost } from "./SSRFprevention.mjs";
import { validateContentType } from "./contentTypeValidation.mjs";
import { readHTML } from "./htmlSizeLimit.mjs";

const MAX_REDIRECTS = 5;
const TIMEOUT = 5000;

export async function fetchWithRedirectLimit(url) {
    let currentURL = new URL(url);

    for (let i = 0; i <= MAX_REDIRECTS; i++) {

        await validatePublicHost(currentURL.hostname);

        const controller = new AbortController();

        const timer = setTimeout(() => {
            controller.abort();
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

        } finally {
            clearTimeout(timer);
        }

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

            if (!["http:", "https:"].includes(currentURL.protocol)) {
                throw new Error("Invalid redirect protocol");
            }

            if (currentURL.username || currentURL.password) {
                throw new Error("Redirect credentials are not allowed");
            }

            continue;
        }

        if (!response.ok) {
            const status=response.status
            const statusText=response.statusText
            await response.body?.cancel();
            const error=new Error("Website request failed",status,statusText);
            error.status=502
            error.targetStatus=status
            throw error            
        }

        validateContentType(response);

        const html = await readHTML(response);

        return {
            html,
            url: currentURL.href,
            status: response.status
        };
    }

    throw new Error("Maximum redirects exceeded");
}

