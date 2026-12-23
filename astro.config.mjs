import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import security from "./src/integrations/security.mjs";

// Redirecty ze starych adresów (statyczny fallback; 301 robi plik public/_redirects)
export default defineConfig({
  site: "https://coffeecod3r.dev",
  output: "static",
  build: { inlineStylesheets: "always" },
  // Skrypty modułów zawsze jako pliki: mniej hashy w CSP i brak skryptu data: przy przejściach (ClientRouter).
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes("/design") && !page.includes("/dziekuje") && !page.includes("/demo/") }), security()],
  redirects: {
    "/about": "/portfolio/o-mnie",
    "/projects": "/portfolio/projekty",
    "/contact": "/kontakt",
  },
});
