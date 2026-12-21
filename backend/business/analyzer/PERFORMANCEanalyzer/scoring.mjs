backend/business/analyzer//scoring.mjs
export function createReport() {
  const issues = [];
  let score = 100;
  return {
    add({ penalty, severity, message, why, fix }) {
      score -= penalty;
      issues.push({ severity, message, why, fix });
    },
    finish(metrics = {}) {
      return { score: Math.max(0, score), issues, metrics };
    }
  };
}