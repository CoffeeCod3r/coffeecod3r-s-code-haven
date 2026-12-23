// Lighthouse mobile, mediana z N przebiegów. Najpierw: node scripts/serve-dist.mjs 4500 ; potem: node scripts/qa-lighthouse.mjs
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const base = process.env.BASE ?? "http://localhost:4500";
const N = Number(process.env.RUNS ?? 3);
const med = (a) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
const PAGES = process.env.PAGES?.split(",") ?? ["/", "/uslugi/strona-wizytowka/", "/realizacje/", "/portfolio/"];
for (const path of PAGES) {
  const runs = [];
  for (let i = 0; i < N; i++) {
    const out = join(tmpdir(), `lh-qa-${i}.json`);
    try { execSync(`npx --yes lighthouse "${base}${path}" --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="${out}" --quiet`, { stdio: "ignore", timeout: 120000 }); } catch {}
    runs.push(JSON.parse(readFileSync(out, "utf8")));
  }
  const c = (k) => med(runs.map((r) => Math.round(r.categories[k].score * 100)));
  const a = (k) => med(runs.map((r) => r.audits[k].numericValue));
  console.log(`${path} perf ${c("performance")} (${runs.map((r) => Math.round(r.categories.performance.score * 100)).join("/")}) a11y ${c("accessibility")} bp ${c("best-practices")} seo ${c("seo")} LCP ${(a("largest-contentful-paint") / 1000).toFixed(1)}s CLS ${a("cumulative-layout-shift").toFixed(3)} TBT ${Math.round(a("total-blocking-time"))}ms`);
}
