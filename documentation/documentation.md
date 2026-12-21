# documentation
- Web autopsy
- |___backend
- |   |___application
- |   |   |___controller
- |   |   |   |___auditController.mjs
- |   |   |
- |   |   |___middleware
- |   |   |   |___errorHandler.mjs
- |   |   |   |___notFound.mjs
- |   |   |   |___requestLonger.mjs
- |   |   |   |___rateLimiter.mjs
- |   |   |   |___validateAuditRequest.mjs
- |   |   |
- |   |   |___routes
- |   |       |___auditRouter.mjs
- |   |
- |   |___business
- |   |   |___analyzer
- |   |   |   |___ACCESSIBILITYanalyzer
- |   |   |   |   |___ACCESSIBILITYanalyzer.mjs
- |   |   |   |   
- |   |   |   |___CODE-QUALITYanalyzer
- |   |   |   |   |___CODE-QUALITYanalyzer.mjs
- |   |   |   |
- |   |   |   |___PERFORMANCEanalyzer
- |   |   |   |   |___PERFORMANCEanalyzer.mjs
- |   |   |   |  
- |   |   |   |___PRIORITY-TO-FIXanalyzer.mjs
- |   |   |   |   |___PRIORITY-TO-FIXanalyzer.mjs
- |   |   |   |
- |   |   |   |___SECURITYanalyzer.mjs
- |   |   |   |   |___SECURITYanalyzer.mjs
- |   |   |   |   
- |   |   |   |___SEOanalyzer.mjs
- |   |   |       |___SEOanalyzer.mjs
- |   |   |
- |   |   |___services
- |   |       |___htmlParser.mjs
- |   |       |___websiteFetcher.mjs
- |   |       |___auditServices.mjs
- |   |
- |   |___infrastructure
- |   |   |___config
- |   |   |
- |   |   |___security
- |   |   |   |___contentTypeValidation.mjs
- |   |   |   |___htmlSizeLimit.mjs
- |   |   |   |___redirectLimit.mjs
- |   |   |   |___securityCombined.mjs
- |   |   |   |___SSRFprevention.mjs
- |   |   |   |___timeout.mjs
- |   |   |
- |   |   |___utils
- |   |       |__auditQueue.mjs
- |   |       |__longer.mjs
- |   |
- |   |___testing
- |   |   |___API-Testing.mjs
- |   |   |___integrationTesting.mjs
- |   |   |___securityTesting.mjs
- |   |
- |   |___app.mjs
- |   |___server.mjs
- |   |___TASK.md
- |
- |___ documentation/
- |
- |___frontend
- |   |___asset/
- |   |   |___projectWebAutopsy_css/
- |   |   |   |___projectWebAutopsy-logo.css
- |   |   |   |___projectWebAutopsy.css
- |   |   |   |___projectWebAutopsy-overview.css
- |   |   |   |___projectWebAutopsyAccesbility.css
- |   |   |   |___projectWebAutopsyPerformance.css
- |   |   |   |___projectWebAutopsySecurity.css
- |   |   |   |___projectWebAutopsyToolbox.css
- |   |   |___projectWebAutopsy_js/
- |   |      |___audit.js
- |   |      |___ProjectWebAutopsy.js
- |   |      
- |   |   
- |   |
- |   |___index.html
- |   |___modules
- |         |___auditURL.fromFRONTEND.mjs
- |         |___renderDashboar.mjs
- |
- |___node_modules
- |___ujicoba webautopsy
- |___.env
- |___.gitignore
- |___package-lock.json
- |___ package.json
- |___README.md


 *** "dependencies": { "chart.js": "^4.6.2","cheerio": "^1.2.0","express": "^5.3.0",   "express-rate-limit": "^8.7.5","helmet": "^8.3.0","ipaddr.js": "^2.5.0","p-queue": "^10.0.0","pino": "^10.4.0","pino-http": "^11.0.0","zod": "^4.6.7"} ***








