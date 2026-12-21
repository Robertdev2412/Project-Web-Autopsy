//backend/business/services/auditServises.mjs

import { fetchWebsite } from "./websiteFetcher.mjs";
import { scrape } from "./htmlParser.mjs";
import { analyzeSEO } from "../analyzer/SEOanalyzer/SEOanalyzer.mjs";
import { analyzeAccessibility } from "../analyzer/ACCESsiBILITYanalyzer/ACCESSIBILITYanalyzer.mjs";

export async function auditWebsite(url) {
    const website =await fetchWebsite(url)
    const page =scrape(website.html)
    return {
        url:website.url,
        categories:{
            seo:analyzeSEO(page),
             accessibility:analyzeAccessibility(page)
        }
    }
}
