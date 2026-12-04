//backend/application/middleware/validateAuditRequest.mjs

export function validateAuditRequest(req, res, next) {
    const { url } = req.body ?? {};

    if (typeof url !== "string" || !url.trim()) {
        return res.status(400).json({
            status: "error",
            message: "URL should not be empty"
        });
    }

    let parsedUrl;

    try {
        parsedUrl = new URL(url.trim());
    } catch {
        return res.status(400).json({
            status: "error",
            message: "Invalid URL format"
        });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        return res.status(400).json({
            status: "error",
            message: "Protocol must be HTTP or HTTPS"
        });
    }

    if (parsedUrl.username || parsedUrl.password) {
        return res.status(400).json({
            status: "error",
            message: "URL credentials are not allowed"
        });
    }

    if (!parsedUrl.hostname) {
        return res.status(400).json({
            status: "error",
            message: "Hostname not found"
        });
    }

    req.auditUrl = parsedUrl.href;

    next();
}
