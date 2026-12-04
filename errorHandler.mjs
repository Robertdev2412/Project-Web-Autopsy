//backend/application/middleware/errorHandler.mjs


export function errorHandler(err, req, res, next) {
    console.error("========Application Error========");
    console.error('name:',err.name)
    console.error('message:',err.message)
    console.error('status:',err.status)
    console.error('target status:',err.targetStatus)
    console.error('code:',err.code)
    console.error('stack:',err.stack)
   
    if (res.headersSent) {
        return next(err);
    }

    const statusCode =
        Number.isInteger(err.status) &&
        err.status >= 400 &&
        err.status <= 599
            ? err.status
            : 500;

    return res.status(statusCode).json({
        status: "error",
        message: statusCode < 500
            ? err.message
            : "Internal server error"
    });
}
