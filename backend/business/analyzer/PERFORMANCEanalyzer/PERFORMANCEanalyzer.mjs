// PERFORMANCEanalyzer.mjs
import { createReport } from "./scoring.mjs";

const LIMITS = {
  ttfbGoodMs: 800,
  ttfbPoorMs: 1800,
  compressMinBytes: 1500,
  htmlHeavyBytes: 500 * 1024,
  manyRequests: 80
};
const COMPRESSED = ["gzip", "br", "zstd", "deflate"];

export function analyzePerformance(page, website) {
  const report = createReport();
  const { timing, bytes, headers} = website;
  const redirects=timing.redirects;
  const perf = page.performance;

  if (timing.ttfbMs > LIMITS.ttfbPoorMs) {
    report.add({ penalty: 30, severity: "critical",
      message: `Server slow response (${timing.ttfbMs} ms)`,
      why: "Pengunjung menunggu lama sebelum melihat apa pun.",
      fix: "Periksa hosting, caching, dan proses di sisi server." });
  } else if (timing.ttfbMs > LIMITS.ttfbGoodMs) {
    report.add({ penalty: 15, severity: "medium",
      message: `Response kinda slow (${timing.ttfbMs} ms)`,
      why: "all loading proccess start after first response.",
      fix: "Aktifkan caching atau pindah ke hosting yang lebih dekat pengunjung." });
  }

  const encoding = (headers["content-encoding"] || "").toLowerCase();
  if (bytes > LIMITS.compressMinBytes && !COMPRESSED.includes(encoding)) {
    report.add({ penalty: 15, severity: "medium",
      message: "HTML tidak dikompres",
      why: "Data yang dikirim lebih besar dari yang diperlukan.",
      fix: "Aktifkan kompresi gzip atau brotli di server." });
  }

  if (bytes > LIMITS.htmlHeavyBytes) {
    report.add({ penalty: 10, severity: "medium",
      message: `HTML sangat besar (${Math.round(bytes / 1024)} KB)`,
      why: "Halaman berat lebih lama dibuka, terutama di jaringan lambat.",
      fix: "Pindahkan script/style inline ke file terpisah dan kurangi markup." });
  }

  if (perf.blocking_scripts > 0) {
    report.add({ penalty: Math.min(20, perf.blocking_scripts * 5), severity: "medium",
      message: `${perf.blocking_scripts} script di <head> menghambat tampilan`,
      why: "Browser berhenti menggambar halaman sampai script selesai diunduh.",
      fix: "Tambahkan atribut defer atau async pada script." });
  }

  if (perf.requests_estimate > LIMITS.manyRequests) {
    report.add({ penalty: 10, severity: "medium",
      message: `Perkiraan ${perf.requests_estimate} request dari HTML`,
      why: "Setiap file tambahan menambah waktu tunggu.",
      fix: "Gabungkan atau kurangi file script, style, dan gambar." });
  }

  if (perf.images_without_dimensions > 0) {
    report.add({ penalty: Math.min(10, perf.images_without_dimensions), severity: "low",
      message: `${perf.images_without_dimensions} gambar tanpa width/height`,
      why: "Tata letak bisa bergeser saat gambar selesai dimuat.",
      fix: "Isi atribut width dan height pada tag <img>." });
  }

  if (redirects >= 2) {
    report.add({ penalty: 5, severity: "low",
      message: `Ada ${redirects} kali redirect sebelum halaman muncul`,
      why: "Tiap redirect menambah satu putaran tunggu.",
      fix: "Arahkan URL langsung ke alamat akhirnya." });
  }

  return report.finish({
    ttfbMs: timing.ttfbMs,
    responseMs: timing.totalMs,
    htmlBytes: bytes,
    requestsEstimate: perf.requests_estimate,
    fullyLoadedMs: null, pageLoadMs: null,   // menunggu PageSpeed Insights
    lcp: null, inp: null, cls: null
  });
}


timing;