# coffeecod3r.dev

Strona CoffeeCod3r: oferta dla firm z Opola (`/`), portfolio po angielsku (`/portfolio`) i kontakt (`/kontakt`).

Astro (static) + wyspy React + Tailwind + framer-motion + View Transitions.
Wymaga Node.js >= 22.23.4.

```
npm install
npm run dev      # podgląd lokalny
npm run build    # statyczny build do dist/
```

Dane kontaktowe i liczby (wiek, rok startu) są w `src/data/site.ts`.
Przekierowania ze starych adresów: `public/_redirects` (Cloudflare Pages / Netlify).
