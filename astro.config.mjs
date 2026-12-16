import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

// Redirecty ze starych adresów (statyczny fallback; 301 robi plik public/_redirects)
export default defineConfig({
  site: "https://coffeecod3r.dev",
  output: "static",
  build: { inlineStylesheets: "always" },
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes("/design") && !page.includes("/dziekuje") && !page.includes("/demo/") })],
  redirects: {
    "/about": "/portfolio/o-mnie",
    "/projects": "/portfolio/projekty",
    "/contact": "/kontakt",
  },
});
