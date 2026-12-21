// backend/application/routes/auditRouter.mjs

import express from "express";

import { checkURL } from "../controller/auditController.mjs";

import {
    validateAuditRequest
} from "../middleware/validateAuditRequest.mjs";

const router = express.Router();

router.post(
    "/audit",
    validateAuditRequest,
    checkURL
);

export default router;
