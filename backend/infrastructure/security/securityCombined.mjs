//backend/infrastructure/security/security combined.mjs

import { fetchWithRedirectLimit } from "./redirectLimit.mjs";

export async function securityCombined(url) {
    const response = await fetchWithRedirectLimit(url);

    return {
        html: response.html,
        url: response.url,
        status: response.status
    };
}