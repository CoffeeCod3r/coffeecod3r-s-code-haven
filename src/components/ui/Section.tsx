import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  tone?: "dark" | "surface" | "cream";
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function Section({ id, tone = "dark", eyebrow, title, lead, children, className }: Props) {
  const cream = tone === "cream";
  return (
    <section id={id} className={cn("section-y scroll-mt-20 px-6", tone === "cream" && "tone-cream", tone === "surface" && "tone-surface", className)}>
      <div className="container-grid p-0">
        {(eyebrow || title || lead) && (
          <header className="mb-10 max-w-2xl lg:mb-14">
            {eyebrow && (
              <p data-reveal className={cn("mb-3 font-mono text-sm", cream ? "text-ink-accent" : "text-terminal-green")}>
                {"> "}{eyebrow}
              </p>
            )}
            {title && (
              <h2 data-reveal style={{ ["--i" as string]: 1 }} className="text-step-3">
                {title}
              </h2>
            )}
            {lead && (
              <p data-reveal style={{ ["--i" as string]: 2 }} className={cn("mt-4 text-step-1", cream ? "text-ink-muted" : "text-muted-foreground")}>
                {lead}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
