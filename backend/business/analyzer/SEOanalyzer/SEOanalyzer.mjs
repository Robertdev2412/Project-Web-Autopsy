//backend/business/analyzer/SEOanalyzer/SEOanalyzer.mjs

export function analyzeSEO(page) {
  const issues = [];
  let score = 100;

  function report(penalty, severity, message, fix) {
    score -= penalty;
    issues.push({ severity, message, fix });
  }

  if (!page.title) {
    report(25, "critical", "page doesnt <title>",
      "add <title> to explain the page");
  } else if (page.title.length > 60) {
    report(5, "low", "Title more than 60 character",
      "make it short");
  }

  if (!page.description) {
    report(20, "medium", "Meta description null",
      'add <meta name="description" content="...">');
  }

  if (page.h1_count === 0) {
    report(25, "critical", "does not <h1>",
      "add <h1> as title");
  } else if (page.h1_count > 1) {
    report(10, "medium", "has more than 1  <h1>",
      "leave just 1 <h1> ");
  }

  if (page.images_without_Alt > 0) {
    report(Math.min(15, page.images_without_Alt * 2), "medium",
      `${page.images_without_Alt} picture without alt`,
      "add atribut alt to picturer");
  }

  if (page.links_Without_Href > 0) {
    report(5, "low", `${page.links_Without_Href} link without href`,
      "add href to link or replace with <button>");
  }

  return { score: Math.max(0, score), issues };
}