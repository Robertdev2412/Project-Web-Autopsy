//backend/middleware/rateLimiter.mjs

import rateLimit from "express-rate-limit";

export const auditLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-8",

    legacyHeaders: false,

    message: {
        status: "error",
        message: "To many audit request. try it latter."
    },

    handler(req, res, next, options) {
        return res.status(options.statusCode).json(options.message);
    }
});