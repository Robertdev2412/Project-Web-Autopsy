//backend/application/middleware/validateAuditRequest.mjs
import { z } from "zod";

const auditSchema = z.object({
    url: z.string()
        .trim()
        .min(1, "URL cannot empty")
        .max(2048, "URL too long")
        .url("Format URL invalid")
        .transform(value => new URL(value))
        .refine(
            url => ["http:", "https:"].includes(url.protocol),
            "Protocol must HTTP or HTTPS"
        )
        .refine(
            url => !url.username && !url.password,
            "URL credentials is not allowed"
        )
        .refine(
            url => url.hostname.length > 0,
            "Hostname undefined"
        )
        .transform(url => url.href),

}).strict();

export function validateAuditRequest(req, res, next) {

    const result = auditSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            status: "error",
            message: "request validation failed",

            errors: result.error.issues.map(issue => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });
    }

    req.auditUrl = result.data.url;

    next();
}