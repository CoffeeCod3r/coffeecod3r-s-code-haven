import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  /** fragment (podciąg tekstu) wyróżniony akcentem */
  highlight?: string;
  as?: "h1" | "h2";
  className?: string;
  /** ms na znak */
  speed?: number;
};

// Wpisywanie jak w terminalu – czysty CSS (animacja opacity per znak), bez JS i bez skoków layoutu:
// pełny tekst jest w DOM od początku (SEO, czytniki ekranu), znaki tylko „zapalają się” po kolei.
export function TypedHeading({ text, highlight, as: Tag = "h1", className, speed = 28 }: Props) {
  const start = highlight ? text.indexOf(highlight) : -1;
  const chars = Array.from(text);
  let offset = 0;
  return (
    <Tag aria-label={text} className={className} style={{ ["--type-speed" as string]: `${speed}ms` } as CSSProperties}>
      <span aria-hidden="true">
        {chars.map((ch, i) => {
          const hl = start >= 0 && i >= start && i < start + (highlight?.length ?? 0);
          if (ch === " ") offset++;
          return (
            <span key={i} className={cn("type-char", hl && "text-primary")} style={{ ["--c" as string]: i - offset * 0.6 }}>
              {ch}
            </span>
          );
        })}
        <span className="caret" style={{ animationDelay: "0s" }} />
      </span>
    </Tag>
  );
}
