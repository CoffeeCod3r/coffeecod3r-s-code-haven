# Wdrożenie coffeecod3r.dev

## Stan obecny: GitHub Pages
Push na `main` buduje i publikuje stronę (`.github/workflows/deploy.yml`). Na GitHub Pages działa CSP z `<meta>` i przekierowanie `www`, ale **nie da się** ustawić własnych nagłówków (HSTS z subdomenami, X-Content-Type-Options, frame-ancestors), cache ani prawdziwych 301. Do tego potrzebny jest Cloudflare Pages albo Netlify.

## Cloudflare Pages
1. Workers & Pages → Create → Pages → Connect to Git → to repozytorium.
2. Build command `npm run build`, output `dist`, zmienna `NODE_VERSION=24`.
3. Dodaj zmienne z `.env.example` (formularz, Turnstile, analityka).
4. Custom domains: `coffeecod3r.dev` i `www.coffeecod3r.dev`.
5. www → bez www: Rules → Redirect Rules → „www to root” (301). `_redirects` nie obsługuje przekierowań między domenami.
6. Przenieś DNS z GitHub Pages i wyłącz GitHub Pages w Settings → Pages (oraz workflow `deploy.yml`).

`dist/_headers` (CSP, HSTS, nosniff, Referrer-Policy, cache) i `_redirects` działają automatycznie.

## Netlify
Import z GitHub; ustawienia są w `netlify.toml` (build, Node 24, 301 www → bez www).

## Adresy z #
Fragment po `#` nie trafia do serwera, więc 301 jest niemożliwe. Przekierowuje je skrypt w `src/layouts/Base.astro`.

## Kontrola jakości (lokalnie, wymaga Chrome)
```
npm run build
node scripts/serve-dist.mjs 4500      # w osobnym terminalu
node scripts/qa-static.mjs            # linki, meta, OG, JSON-LD, zakazane słowa
node scripts/qa-browser.mjs           # axe, 360/768/1280, reduced motion, CSP, opóźnienie interakcji
node scripts/qa-lighthouse.mjs        # Lighthouse mobile
```
