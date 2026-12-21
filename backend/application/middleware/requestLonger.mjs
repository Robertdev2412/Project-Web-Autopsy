//backend/application/middleware/requestLogger.mjs

import pinoHttp from "pino-http";
import { logger } from "../../infrastructure/utils/logger.mjs";

export const requestLonger = pinoHttp({
    logger,

    customLogLevel(req, res, error) {
        if (error || res.statusCode >= 500) {
            return "error";
        }

        if (res.statusCode >= 400) {
            return "warn";
        }

        return "info";
    },

    serializers: {
        req(req) {
            return {
                method: req.method,
                url: req.url,
                remoteAddress: req.remoteAddress
            };
        },

        res(res) {
            return {
                statusCode: res.statusCode
            };
        }
    }
});











