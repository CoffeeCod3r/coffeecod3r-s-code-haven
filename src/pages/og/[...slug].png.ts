import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { renderOg } from "../../lib/og";
import { demos } from "../../data/demos";
import { cases } from "../../data/realizacje";
import { allServices, showDrafts } from "../../lib/services";

type Og = { kicker: string; title: string; footer?: string };

export const getStaticPaths: GetStaticPaths = async () => {
  const out: { params: { slug: string }; props: Og }[] = [
    { params: { slug: "home" }, props: { kicker: "hello_firmo.js", title: "Strony i automatyzacje dla firm z Opola", footer: "Darmowy szkic w 48 h" } },
    { params: { slug: "portfolio" }, props: { kicker: "portfolio", title: "Developer portfolio: CoffeeCod3r", footer: "Opole, Poland" } },
    { params: { slug: "portfolio/o-mnie" }, props: { kicker: "about", title: "About me: stack, journey and certificates" } },
    { params: { slug: "portfolio/projekty" }, props: { kicker: "projects", title: "Things I actually built" } },
    { params: { slug: "kontakt" }, props: { kicker: "kontakt", title: "Masz pomysł? Pogadajmy.", footer: "Odpowiedź do 24 h w dni robocze" } },
    { params: { slug: "darmowy-audyt" }, props: { kicker: "darmowy audyt", title: "5 rzeczy do poprawy na stronie i w wizytówce Google", footer: "w 48 h, za darmo" } },
    { params: { slug: "dziekuje" }, props: { kicker: "dziekuje", title: "Dziękuję! Wiadomość dotarła." } },
    { params: { slug: "polityka-prywatnosci" }, props: { kicker: "rodo", title: "Polityka prywatności" } },
    { params: { slug: "design" }, props: { kicker: "design", title: "Design system" } },
    { params: { slug: "dev" }, props: { kicker: "dev", title: "Dla rekruterów: stack i projekty" } },
    { params: { slug: "404" }, props: { kicker: "404", title: "Tej strony nie ma. Kawa się wylała." } },
    ...demos.map((d) => ({ params: { slug: `demo/${d.slug}` }, props: { kicker: "projekt demonstracyjny", title: `Demo strony: ${d.name}` } })),
    { params: { slug: "uslugi" }, props: { kicker: "uslugi", title: "Strony, menu QR i systemy dla małych firm", footer: "od 390 zł" } },
    { params: { slug: "blog" }, props: { kicker: "blog", title: "Blog: strony i automatyzacje bez żargonu" } },
  ];
  out.push({ params: { slug: "realizacje" }, props: { kicker: "realizacje", title: "Systemy i strony: co potrafię zbudować", footer: "projekty demonstracyjne" } });
  for (const c of cases) out.push({ params: { slug: `realizacje/${c.slug}` }, props: { kicker: c.kicker, title: c.title, footer: "projekt demonstracyjny" } });
  for (const s of await allServices()) {
    out.push({
      params: { slug: s.data.path ? s.id : `uslugi/${s.id}` },
      props: { kicker: s.data.kicker, title: s.data.h1, footer: `${s.data.package.name}: ${s.data.package.priceLabel}` },
    });
  }
  for (const p of await getCollection("blog", (p) => showDrafts || !p.data.draft)) {
    out.push({ params: { slug: `blog/${p.id}` }, props: { kicker: "blog", title: p.data.title } });
  }
  return out;
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as Og);
  return new Response(png, { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" } });
};
