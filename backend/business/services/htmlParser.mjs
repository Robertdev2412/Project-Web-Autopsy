// backend/business/services/htmlPerser.mjs

import * as cheerio from "cheerio";
export  function scrape(html) {
    try {
    
    const $ = cheerio.load(html);
     const title = $("title").text().trim();
    const description = $('meta[name="description"]').attr("content");
    const h1 = $("h1");
    const images = $("img");
    const links = $("a");
 
    const imagesWithoutAlt = images.filter(
      (i, el) =>{return !$(el).attr("alt")}
    );
    const linksWithoutHref = links.filter(
      (i, el) => {return !$(el).attr("href")}
    );
    const imagesMissingAltAttr = images.filter(
  (i, el) => $(el).attr("alt") === undefined
);

   
      const result={
      title:title,
      description:description,
      h1_count:h1.length,
      images_without_Alt:imagesWithoutAlt.length,
      links_Without_Href:linksWithoutHref.length,
      accessibility:{
        images_total:images.length,
        images_missing_alt:imagesMissingAltAttr.length
      }
    }
    //imagesMissingAltAttr dan imagesWithoutAlt bedanya apa coba
    console.log("Title:", title ? "VALID" : "INVALID");
    console.log("Meta Description:", description ? "VALID" : "INVALID");
    console.log("H1:", h1.length === 1 ? "VALID" : "CHECK NEEDED");
    console.log("Images without Alt:", imagesWithoutAlt.length);
    console.log("Links without Href:", linksWithoutHref.length);

    return result
    } catch (error) {
        console.log('scraping error',error.message)
        throw error
    }   
}




// import * as cheerio from "cheerio";

// export function scrape(html) {
//   try {
//     const $ = cheerio.load(html);

//     const title = $("title").text().trim();

//     const description = $('meta[name="description"]')
//       .attr("content") || "";

//     const h1 = $("h1");

//     const images = $("img");
//     const links = $("a");

//     const imagesWithoutAlt = images.filter((i, el) => {
//       return !$(el).attr("alt")?.trim();
//     });

//     const linksWithoutHref = links.filter((i, el) => {
//       return !$(el).attr("href")?.trim();
//     });

//     const result = {
//       title,
//       description,
//       h1_count: h1.length,
//       images_without_alt: imagesWithoutAlt.length,
//       links_without_href: linksWithoutHref.length
//     };

//     console.log("SCRAPING RESULT:", result);

//     return result;

//   } catch (error) {
//     console.error("Scraping error:", error.message);
//     throw error;
//   }
// }




