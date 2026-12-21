// backend/application/controller/auditController.mjs

import { auditWebsite } from "../../business/services/auditServices.mjs";
import { runAudit } from "../../infrastructure/utils/auditQueue.mjs";

export const checkURL = async (req, res, next) => {
  try {
    const result = await runAudit(() => auditWebsite(req.auditUrl));

    return res.status(200).json({
      status: "success",
      data: result
    });
  } catch (error) {
    next(error);
  }
};
