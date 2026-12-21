//backend/infrastructure/utils/requestTimer.mjs

export function createRequestTimer() {
  const startedAt = performance.now();
  let hops = 0, hopStart = 0, headersAt = 0, doneAt = 0;

  return {
    hooks: {
      onHopStart() { hops++; hopStart = performance.now(); },
      onHeaders()  { headersAt = performance.now(); },
      onBodyDone() { doneAt = performance.now(); }
    },
    result() {
      return {
        ttfbMs: Math.round(headersAt - hopStart),
        downloadMs: Math.round(doneAt - headersAt),
        totalMs: Math.round(doneAt - startedAt),
        redirects: hops - 1
      };
    }
  };
}






