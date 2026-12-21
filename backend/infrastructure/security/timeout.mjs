// backend/infrastructure/security/timeout.mjs


export function createTimeout(milliseconds = 5000) {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, milliseconds);

    return {
        signal: controller.signal,

        clear() {
            clearTimeout(timer);
        }
    };
}