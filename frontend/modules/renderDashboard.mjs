//frontend/modules/renderDashboard.mjs

const CARD_SELECTORS = {
  security: ".security",
  accessibility: ".accessibility",
  seo: ".SEO",
  mobile: ".mobile",
  ux: ".UX-Desain",
  codeQuality: ".codeQuality"
};

function countBySeverity(issues) {
  const counts = { critical: 0, medium: 0, low: 0 };
  for (const issue of issues) {
    if (issue.severity in counts) counts[issue.severity]++;
  }
  return counts;
}

function renderCard(card, { score, issues }) {
  const counts = countBySeverity(issues);

  card.querySelector(".websiteInfoScore").textContent = score;
  card.querySelector(".websiteInfoBar").value = score;

  for (const level of ["critical", "medium", "low"]) {
    card.querySelector(`[data-severity='${level}']`).textContent = counts[level];
  }
}

export function renderDashboard(result) {
  const { categories = {} } = result.data;
  const overview = document.querySelector("#overviewSection"); 

  for (const [name, data] of Object.entries(categories)) {
    const card = overview.querySelector(CARD_SELECTORS[name]);
    if (card) renderCard(card, data);
  }
}