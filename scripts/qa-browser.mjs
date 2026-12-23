// Chrome: axe, poziomy scroll na 360/768/1280, prefers-reduced-motion, błędy konsoli/CSP, opóźnienie interakcji.
// Najpierw: node scripts/serve-dist.mjs 4500 ; potem: node scripts/qa-browser.mjs  (CHROME=ścieżka, jeśli inna)
import puppeteer from "puppeteer-core";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const base = process.env.BASE ?? "http://localhost:4500";
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const axe = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const pages = walk("dist").filter((f) => f.endsWith(".html") && !/http-equiv="refresh"/.test(readFileSync(f, "utf8")))
  .map((f) => "/" + relative("dist", f).replaceAll("\\", "/").replace(/index\.html$/, ""));

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox"] });
const problems = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

for (const width of [360, 768, 1280]) for (const reduced of width === 360 ? [false, true] : [false]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 800 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }]);
  let current = "";
  page.on("console", (m) => { if (m.type() === "error" && !(current === "/404.html" && /404/.test(m.text()))) problems.push(`${current} @${width}: konsola: ${m.text().slice(0, 200)}`); });
  page.on("pageerror", (e) => problems.push(`${current} @${width}: błąd JS: ${e.message.slice(0, 200)}`));
  for (const path of pages) {
    current = path;
    await page.goto(base + path, { waitUntil: "load" });
    // przewiń całość, żeby uruchomić sekcje i wyspy, potem poczekaj na animacje
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
    await wait(900);
    const r = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth - window.innerWidth,
      hidden: [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity === "0").length,
    }));
    if (r.over > 1) problems.push(`${path} @${width}: poziomy scroll ${r.over}px`);
    if (reduced && r.hidden) problems.push(`${path} @${width} reduced-motion: ${r.hidden} elementów niewidocznych`);
    // Stan końcowy: bez animacji wejścia (inaczej axe mierzy kontrast w połowie przenikania).
    await page.addStyleTag({ content: "*{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}[data-reveal]{opacity:1!important;transform:none!important}main>section{content-visibility:visible!important}" });
    await wait(150);
    await page.evaluate(axe); // przez CDP, więc CSP strony zostaje włączone
    const res = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] })).violations.map((v) => `${v.id} (${v.impact}) ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | ")}`));
    for (const v of res) problems.push(`${path} @${width}: axe ${v}`);
  }
  await page.close();
}

// Opóźnienie interakcji (przybliżenie INP w laboratorium), telefon z 4x wolniejszym CPU.
const page = await browser.newPage();
await page.setViewport({ width: 360, height: 800, isMobile: true, hasTouch: true });
const cdp = await page.createCDPSession();
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
for (const [path, selectors] of [["/", ["#menu-toggle", "#faq button", "#formularz input[name=name]", "#formularz label:has(input[type=radio][value=firma])"]], ["/uslugi/strona-wizytowka/", ["#menu-toggle", "#faq button"]], ["/realizacje/", ["#menu-toggle"]], ["/portfolio/", ["#menu-toggle"]]]) {
  await page.goto(base + path, { waitUntil: "load" });
  await wait(2500);
  await page.evaluate(() => { window.__d = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.interactionId) window.__d.push(e.duration); }).observe({ type: "event", durationThreshold: 16, buffered: false }); });
  for (const s of selectors) {
    const el = await page.$(s);
    if (!el) { problems.push(`${path}: brak elementu ${s}`); continue; }
    await el.evaluate((n) => n.scrollIntoView({ block: "center", behavior: "instant" }));
    await wait(700);
    await el.click();
    await wait(600);
  }
  const worst = await page.evaluate(() => Math.max(0, ...window.__d));
  console.log(`INP (lab) ${path}: ${worst || "<16"} ms`);
  if (worst > 200) problems.push(`${path}: interakcja ${worst} ms`);
}
await browser.close();
console.log(`stron: ${pages.length}`);
console.log(problems.length ? [...new Set(problems)].join("\n") : "OK: brak problemów");
process.exitCode = problems.length ? 1 : 0;
