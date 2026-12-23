// Lokalny serwer jak produkcja: czyta dist/_headers, kompresuje, zwraca 404.html. Użycie: node scripts/serve-dist.mjs [port]
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, normalize } from "node:path";
import { gzipSync } from "node:zlib";

const root = join(process.cwd(), "dist");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon", ".woff2": "font/woff2" };

const rules = [];
for (const block of readFileSync(join(root, "_headers"), "utf8").split(/\n\s*\n/)) {
  const [path, ...lines] = block.trim().split("\n");
  rules.push({ re: new RegExp("^" + path.replace(/\./g, "\\.").replace(/\*/g, ".*") + "$"), headers: lines.map((l) => { const i = l.indexOf(":"); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }) });
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = join(root, normalize(path));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/")) { res.writeHead(301, { Location: path + "/" }); return res.end(); }
    file = join(file, "index.html");
  }
  let status = 200;
  if (!existsSync(file)) { status = 404; file = join(root, "404.html"); }
  for (const r of rules) if (r.re.test(path)) for (const [k, v] of r.headers) res.setHeader(k, v);
  res.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream");
  let body = readFileSync(file);
  if (/text|json|xml|svg|javascript/.test(res.getHeader("Content-Type")) && /gzip/.test(req.headers["accept-encoding"] ?? "")) { body = gzipSync(body); res.setHeader("Content-Encoding", "gzip"); }
  res.writeHead(status);
  res.end(body);
}).listen(Number(process.argv[2] ?? 4500), () => console.log("dist na http://localhost:" + (process.argv[2] ?? 4500)));
