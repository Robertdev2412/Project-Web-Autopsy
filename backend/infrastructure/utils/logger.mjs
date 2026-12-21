//backend/infrasturcture/utils/logger.mjs

import pino from "pino";

export const logger = pino({
    level: process.env.LOG_LEVEL || "info",

    redact: {
        paths: [
            "password",
            "token",
            "authorization",
            "cookie",
            "req.headers.authorization",
            "req.headers.cookie"
        ],
        censor: "[REDACTED]"
    },

    timestamp: pino.stdTimeFunctions.isoTime
});