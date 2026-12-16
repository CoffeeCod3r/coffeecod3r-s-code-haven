import { getCollection, type CollectionEntry } from "astro:content";

export type Service = CollectionEntry<"uslugi">;
export const serviceUrl = (s: Service) => s.data.path ?? `/uslugi/${s.id}`;
export const ogPath = (s: Service) => `/og/${s.data.path ? s.id : `uslugi/${s.id}`}.png`;

export async function allServices() {
  return (await getCollection("uslugi")).sort((a, b) => a.data.order - b.data.order);
}

// Szkice bloga: widoczne w `astro dev` albo gdy PUBLIC_SHOW_DRAFTS=1; w buildzie produkcyjnym pomijane.
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === "1";
export async function allPosts() {
  const posts = await getCollection("blog", (p) => showDrafts || !p.data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
