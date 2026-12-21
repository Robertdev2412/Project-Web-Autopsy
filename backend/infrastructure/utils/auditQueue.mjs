//backend/infrasturcture/utils/auditQueue.mjs

import PQueue from "p-queue";
export const auditQueue = new PQueue({
    concurrency: 3
});
const MAX_WAITING = 10;
export async function runAudit(task) {

    if (auditQueue.size >= MAX_WAITING) {
        const error = new Error(
            "Audit queue is full. Please try again later."
        );
        error.status = 503;
        throw error;
    }
    return auditQueue.add(task);
}








