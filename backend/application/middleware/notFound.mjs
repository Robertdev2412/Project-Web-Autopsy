//backend/application/middleware/notFound.mjs

export function notFound(req, res) {
    return res.status(404).json({
        status: "error",
        message: "Endpoint not found"
    });
}




