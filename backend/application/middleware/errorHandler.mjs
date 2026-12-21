//backend/application/middleware/errorHandler.mjs

import { logger } from "../../infrastructure/utils/logger.mjs";

export function errorHandler(err, req, res, next) {

    if (res.headersSent) {
        return next(err);
    }

    const statusCode =
        Number.isInteger(err.status) &&
        err.status >= 400 &&
        err.status <= 599
            ? err.status
            : 500;

    logger.error({
        err,
        method: req.method,
        url: req.originalUrl,
        statusCode
    }, "Application error");

    return res.status(statusCode).json({

        status: "error",

        message: statusCode < 500
            ? err.message
            : "Internal server error"

    });
}