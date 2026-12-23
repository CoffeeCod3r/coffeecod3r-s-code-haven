// Po buildzie: liczy hashe skryptów inline, zapisuje CSP w <meta> (działa też na GitHub Pages),
// tworzy dist/_headers (Cloudflare Pages / Netlify) i sitemap.xml.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const origin = (u) => { try { return new URL(u).origin; } catch { return ""; } };

export default function security() {
  return {
    name: "security-headers",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const env = { ...loadEnv("production", process.cwd(), "PUBLIC_"), ...process.env };
        const pages = walk(out).filter((f) => f.endsWith(".html"));
        const hashes = new Set();
        for (const f of pages) {
          const html = readFileSync(f, "utf8");
          for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
            if (/\bsrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs) || !body) continue;
            hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
          }
        }
        const analytics = origin(env.PUBLIC_ANALYTICS_SRC);
        const form = origin(env.PUBLIC_FORM_ENDPOINT);
        const cf = env.PUBLIC_CF_BEACON_TOKEN ? "https://static.cloudflareinsights.com" : "";
        const list = (...p) => p.filter(Boolean).join(" ");
        const policy = [
          "default-src 'self'",
          list("script-src 'self'", ...hashes, "https://challenges.cloudflare.com", analytics, cf),
          "style-src 'self' 'unsafe-inline'", // atrybuty style (animacje, kolory dem)
          "img-src 'self' data:",
          "font-src 'self' data:",
          list("connect-src 'self' https://www.googleapis.com", form, analytics, env.PUBLIC_CF_BEACON_TOKEN ? "https://cloudflareinsights.com" : ""),
          "frame-src https://challenges.cloudflare.com",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join("; ");

        for (const f of pages) {
          const html = readFileSync(f, "utf8");
          const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}">`;
          if (html.includes('<meta charset="UTF-8">')) writeFileSync(f, html.replace('<meta charset="UTF-8">', `<meta charset="UTF-8">${meta}`));
        }

        const headers = `/*
  Content-Security-Policy: ${policy}; frame-ancestors 'none'
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/og/*
  Cache-Control: public, max-age=86400

/*.png
  Cache-Control: public, max-age=604800
`;
        writeFileSync(join(out, "_headers"), headers);
        const map = join(out, "sitemap-0.xml");
        if (existsSync(map)) copyFileSync(map, join(out, "sitemap.xml"));
        const longest = Math.max(...headers.split("\n").map((l) => l.length));
        logger.info(`CSP: ${hashes.size} hashy, najdłuższa linia _headers: ${longest} znaków (limit Cloudflare: 2000)`);
      },
    },
  };
}
