// backend/business/services/websiteFeatcher.mjs

import { securityCombined } from "../../infrastructure/security/securityCombined.mjs";

export async function fetchWebsite(url) {
   
    try {
        const response =await securityCombined(url);
        return {
            success: true,
            html: response.html,
            url: response.url,
            status: response.status
        };

    } catch (error) {
         console.log(`Website fetch failed: ${error.message}`);
        throw error  
    }
}




// async function checkUrl(Url) {
//   try {
//     const response = await fetch(Url);
//       if (!response.ok) {
//       throw new Error(`HTTP Error: ${response.status}`);
//      }
//     const html=await response.text()
//     console.log("Website fetched:", Url);
//     console.table('HTML length : ',html.length);
//     return {
//             url: Url,
//             status: response.status,
//             success: response.ok,
//             html: html
//         };

//   } catch (error) {
//      console.log('backend/services/websiteFeatcher.mjs Error:', error.message);
//      throw error
     
//   }
// }
// export default checkUrl






//pelajari nanti
// import puppeteer from 'puppeteer';
// const browser = await puppeteer.launch({
//     headless: true
// });
// const page = await browser.newPage();
// await page.goto();
// const title = await page.title();
// console.log(title);
// await browser.close();
//ini yg saya dapat dari ai dia kasih library untuk cek browser yg mungkin akan saya pelajari nantinya

