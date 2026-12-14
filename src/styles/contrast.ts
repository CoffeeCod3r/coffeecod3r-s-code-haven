// Sprawdzanie kontrastu WCAG 2.x – używane na stronie /design.
const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex: string) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

export const palette = {
  espresso: "#14110f", surface: "#1d1916", surface2: "#262019", karmel: "#c8773a", karmelHover: "#e08a45",
  krem: "#f3e9dc", muted: "#a89a8a", terminal: "#7bd88f",
  paper: "#fbf6ee", ink: "#14110f", inkMuted: "#5e5245", inkAccent: "#8a4510",
} as const;

export type Pair = { fg: keyof typeof palette; bg: keyof typeof palette; use: string; min: number };
export const pairs: Pair[] = [
  { fg: "krem", bg: "espresso", use: "Tekst podstawowy", min: 4.5 },
  { fg: "krem", bg: "surface2", use: "Tekst na karcie", min: 4.5 },
  { fg: "muted", bg: "espresso", use: "Tekst przygaszony", min: 4.5 },
  { fg: "muted", bg: "surface", use: "Tekst przygaszony na powierzchni", min: 4.5 },
  { fg: "muted", bg: "surface2", use: "Tekst przygaszony na karcie", min: 4.5 },
  { fg: "karmel", bg: "espresso", use: "Link / akcent", min: 4.5 },
  { fg: "karmel", bg: "surface2", use: "Akcent na karcie", min: 4.5 },
  { fg: "karmelHover", bg: "espresso", use: "Link hover", min: 4.5 },
  { fg: "espresso", bg: "karmel", use: "Przycisk primary", min: 4.5 },
  { fg: "espresso", bg: "karmelHover", use: "Przycisk primary hover", min: 4.5 },
  { fg: "terminal", bg: "espresso", use: "Detale terminala", min: 4.5 },
  { fg: "terminal", bg: "surface2", use: "Detale terminala na karcie", min: 4.5 },
  { fg: "ink", bg: "krem", use: "Tekst na kremie", min: 4.5 },
  { fg: "ink", bg: "paper", use: "Tekst na karcie kremowej", min: 4.5 },
  { fg: "inkMuted", bg: "krem", use: "Tekst przygaszony na kremie", min: 4.5 },
  { fg: "inkMuted", bg: "paper", use: "Tekst przygaszony na karcie kremowej", min: 4.5 },
  { fg: "inkAccent", bg: "krem", use: "Akcent tekstowy na kremie", min: 4.5 },
  { fg: "inkAccent", bg: "paper", use: "Akcent tekstowy na karcie kremowej", min: 4.5 },
];
