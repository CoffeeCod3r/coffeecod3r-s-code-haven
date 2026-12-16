import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Obrazy Open Graph 1200x630 generowane w czasie buildu (satori → SVG → PNG), w stylu strony.
const fontDir = join(process.cwd(), "src/assets/og-fonts");
const font = (f: string) => readFileSync(join(fontDir, f));
let fonts: any[] | undefined;
const loadFonts = () =>
  (fonts ??= [
    { name: "Inter", data: font("inter-400.ttf"), weight: 400, style: "normal" },
    { name: "Inter", data: font("inter-600.ttf"), weight: 600, style: "normal" },
    { name: "Fraunces", data: font("fraunces-600.ttf"), weight: 600, style: "normal" },
    { name: "JetBrains Mono", data: font("jetbrains-mono-400.ttf"), weight: 400, style: "normal" },
  ]);

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export async function renderOg(opts: { kicker: string; title: string; footer?: string }): Promise<Uint8Array> {
  const size = opts.title.length > 60 ? 54 : 64;
  const tree = h(
    "div",
    {
      width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "64px 72px", background: "#14110f", color: "#f3e9dc",
      backgroundImage: "radial-gradient(circle at 85% 10%, rgba(200,119,58,0.28), rgba(20,17,15,0) 55%)",
    },
    [
      h("div", { display: "flex", fontFamily: "JetBrains Mono", fontSize: 28, color: "#7bd88f" }, `> ${opts.kicker}`),
      h("div", { display: "flex", fontFamily: "Fraunces", fontWeight: 600, fontSize: size, lineHeight: 1.12, maxWidth: 1000 }, opts.title),
      h("div", { display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Inter", fontSize: 28 }, [
        h("div", { display: "flex", color: "#c8773a", fontWeight: 600 }, "☕ CoffeeCod3r"),
        h("div", { display: "flex", color: "#a89a8a", fontFamily: "JetBrains Mono", fontSize: 24 }, opts.footer ?? "coffeecod3r.dev"),
      ]),
    ],
  );
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: loadFonts() });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
