//backend/app.mjs
import express from "express";
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";

import auditRouter from "./application/routes/auditRouter.mjs";

import { requestLonger } from "./application/middleware/requestLonger.mjs";
import { auditLimiter } from "./application/middleware/rateLimiter.mjs";

import { notFound } from "./application/middleware/notFound.mjs";
import { errorHandler } from "./application/middleware/errorHandler.mjs";

const app = express();

const backendDir = path.dirname(fileURLToPath(import.meta.url));

const frontendPath = path.resolve(
    backendDir,
    "../frontend"
);

// 1. Security headers
app.use(helmet());

// 2. Request logging
app.use(requestLonger);

// 3. Request body limit
app.use(express.json({
    limit: "10kb",
    strict: true
}));

// 4. Static frontend
app.use(express.static(frontendPath));

// 5. Health check
app.get("/api/health", (req, res) => {

    res.status(200).json({
        status: "success",
        message: "Web Autopsy API is running",
        timestamp: new Date().toISOString()
    });

});

// 6. Rate limiting untuk audit
app.use("/api/audit", auditLimiter);

// 7. Audit routes
app.use("/api", auditRouter);

// 8. Not found
app.use(notFound);

// 9. Global error handler
app.use(errorHandler);

export default app;