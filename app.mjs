//backend/app.mjs

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

import auditRouter from "./application/routes/auditRouter.mjs";

import { requestLonger } from "./application/middleware/requestLonger.mjs";
import { notFound } from "./application/middleware/notFound.mjs";
import { errorHandler } from "./application/middleware/errorHandler.mjs";

const app = express();

const backendDir = path.dirname(fileURLToPath(import.meta.url));
const frontendPath = path.resolve(backendDir, "../frontend");

// 1. Request logger
app.use(requestLonger);

// 2. JSON parser
app.use(express.json({
    limit: "10kb"
}));

// 3. Static frontend
app.use(express.static(frontendPath));

// 4. Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Web Autopsy API is running",
        timestamp: new Date().toISOString()
    });
});

// 5. Audit routes
app.use("/api", auditRouter);

// 6. Not found handler
app.use(notFound);

// 7. Error handler
app.use(errorHandler);

export default app;
