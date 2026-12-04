//backend/infrastructure/security/content Type Validation.mjs

export function validateContentType(response) {
    const contentType = response.headers.get("content-type");

    if (!contentType) {
        throw new Error("Content-Type not found");
    }

    const mimeType = contentType
        .split(";")[0]
        .trim()
        .toLowerCase();

    const allowedTypes = [
        "text/html",
        "application/xhtml+xml"
    ];

    if (!allowedTypes.includes(mimeType)) {
        throw new Error("Content-Type not allowed");
    }

    return true;
}

