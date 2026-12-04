// backend/application/controller/auditController.mjs

import { fetchWebsite } from "../../business/services/websiteFetcher.mjs";
import { scrape } from "../../business/services/htmlParser.mjs";

export const checkURL = async (req, res, next) => {
    try {
        const website = await fetchWebsite(req.auditUrl);

        const result = scrape(website.html);

        return res.status(200).json({
            status: "success",
            data: result
        });

    } catch (error) {
        next(error);
    }
};

