// Kontrola dist/: linki i zasoby (zero 404), meta, obrazy OG, JSON-LD, zakazane słowa. node scripts/qa-static.mjs
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(process.cwd(), "dist");
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(root);
const pages = files.filter((f) => f.endsWith(".html"));
const problems = [];
const exists = (p) => { const f = join(root, decodeURIComponent(p)); return existsSync(f) && (statSync(f).isFile() || existsSync(join(f, "index.html"))); };
const titles = new Map(), descs = new Map();
let links = 0, lds = 0;

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const page = "/" + relative(root, file).replaceAll("\\", "/").replace(/index\.html$/, "");
  if (/http-equiv="refresh"/.test(html)) continue; // przekierowania Astro
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const urls = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/gi)) urls.push(...m[1].split(",").map((s) => s.trim().split(" ")[0]));
  for (let u of urls) {
    u = u.replace(/&amp;/g, "&").replace(/^https:\/\/coffeecod3r\.dev/, "");
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    links++;
    const [path, hash] = u.split("#");
    const clean = path.split("?")[0];
    if (clean && !exists(clean.startsWith("/") ? clean : page + clean)) problems.push(`${page}: brak ${u}`);
    if (hash && (!clean || clean === page)) { if (!ids.has(hash)) problems.push(`${page}: brak kotwicy #${hash}`); }
    else if (hash && clean && exists(clean)) {
      const t = readFileSync(join(root, clean, "index.html"), "utf8");
      if (!t.includes(`id="${hash}"`)) problems.push(`${page}: brak kotwicy ${u}`);
    }
  }
  const get = (re) => html.match(re)?.[1];
  const title = get(/<title>([^<]*)<\/title>/), desc = get(/name="description" content="([^"]*)"/);
  if (!title || !desc) problems.push(`${page}: brak title/description`);
  for (const [map, v, label] of [[titles, title, "title"], [descs, desc, "description"]]) { if (map.has(v)) problems.push(`${page}: ${label} taki sam jak ${map.get(v)}`); map.set(v, page); }
  if (!get(/rel="canonical" href="([^"]+)"/)) problems.push(`${page}: brak canonical`);
  if (!/<html lang="(pl|en)"/.test(html)) problems.push(`${page}: brak lang`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${page}: liczba H1 = ${(html.match(/<h1[\s>]/g) ?? []).length}`);
  const og = get(/property="og:image" content="([^"]+)"/)?.replace("https://coffeecod3r.dev", "");
  if (!og || !exists(og) || og.includes("default")) problems.push(`${page}: og:image ${og}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    lds++;
    try {
      const data = JSON.parse(json);
      for (const n of data["@graph"] ?? [data]) {
        const need = { Service: ["name", "provider"], FAQPage: ["mainEntity"], BreadcrumbList: ["itemListElement"], BlogPosting: ["headline", "datePublished", "image"], ProfessionalService: ["name", "address", "url"], Person: ["name"], WebSite: ["url", "name"], CreativeWork: ["name"] }[n["@type"]];
        if (!need) problems.push(`${page}: nieznany typ ${n["@type"]}`);
        else for (const k of need) if (!n[k] || n[k].length === 0) problems.push(`${page}: ${n["@type"]} bez ${k}`);
      }
    } catch (e) { problems.push(`${page}: zły JSON-LD ${e.message}`); }
  }
}

// Zakazane słowa w kodzie produkcyjnym (źródła + dist).
const src = [...walk(join(process.cwd(), "src")), ...walk(join(process.cwd(), "public")), join(process.cwd(), "astro.config.mjs"), ...files].filter((f) => /\.(astro|tsx?|mjs|js|css|md|mdx|html|json|txt|xml|webmanifest)$/.test(f));
for (const f of src) {
  const m = readFileSync(f, "utf8").match(/lovable|gpteng|lorem|\bTODO\b/);
  const mi = readFileSync(f, "utf8").match(/lovable|gpteng|lorem ipsum/i);
  if (m || mi) problems.push(`${relative(process.cwd(), f)}: słowo „${(m || mi)[0]}”`);
}

console.log(`stron: ${pages.length}, linków/zasobów: ${links}, bloków JSON-LD: ${lds}`);
console.log(problems.length ? [...new Set(problems)].join("\n") : "OK: brak problemów");
process.exitCode = problems.length ? 1 : 0;
