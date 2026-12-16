import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const faqItem = z.object({ q: z.string(), a: z.string() });

// Podstrony usług: dane w frontmatterze, dodatkowa treść w ciele pliku .md.
const uslugi = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/uslugi" }),
  schema: z.object({
    title: z.string().max(60, "title: max 60 znaków"),
    description: z.string().max(155, "description: max 155 znaków"),
    h1: z.string(),
    lead: z.string(),
    kicker: z.string(),
    /** nazwa w nawigacji / okruszkach / linkach „powiązane” */
    name: z.string(),
    /** ścieżka; domyślnie /uslugi/{id} */
    path: z.string().optional(),
    order: z.number().default(10),
    problems: z.array(z.object({ problem: z.string(), solution: z.string() })).length(3),
    package: z.object({
      name: z.string(),
      priceLabel: z.string(),
      /** liczba do schema.org; brak = wycena indywidualna */
      priceFrom: z.number().optional(),
      includes: z.array(z.string()).min(4).max(7),
      note: z.string().optional(),
    }),
    demo: z.object({
      kind: z.enum(["site", "carousel", "case", "google"]),
      site: z.string().optional(),
      case: z.string().optional(),
    }),
    faq: z.array(faqItem).min(4).max(5),
    related: z.array(z.string()).min(2).max(3),
    formIndustry: z.string(),
    formPackage: z.enum(["start", "wizytowka", "firma", "systemy", "opieka", "nie-wiem"]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(155),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** szkic: nie trafia do buildu produkcyjnego (widoczny w `astro dev` lub przy PUBLIC_SHOW_DRAFTS=1) */
    draft: z.boolean().default(false),
  }),
});

export const collections = { uslugi, blog };
