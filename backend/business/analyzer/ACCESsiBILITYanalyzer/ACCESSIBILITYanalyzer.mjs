//backend/analyzer/ACCESBILITYanalyzer.mjs
export function analyzeAccessibility(page) {
  const { accessibility } = page;
  const issues = [];
  let score = 100;

  function report(penalty, severity, message, fix) {
    score -= penalty;
    issues.push({ severity, message, fix });
  }

  if (accessibility.images_missing_alt > 0) {
    const n = accessibility.images_missing_alt;
    report(Math.min(30, n * 5), "critical",
      `${n} picture does not has atribut alt`,
      'add alt to explain the picture. if the picture just decoration, contain  alt=""');
  }

  return { score: Math.max(0, score), issues };
}

