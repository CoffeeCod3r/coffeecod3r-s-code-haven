import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FaqItem = { q: string; a: ReactNode };

// Accordion wg wzorca WAI-ARIA: Enter/Spacja otwiera, strzałki góra/dół, Home/End przechodzą między pytaniami.
export function Faq({ items, tone = "dark", defaultOpen = 0 }: { items: FaqItem[]; tone?: "dark" | "cream"; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const cream = tone === "cream";

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    const go = (n: number) => { e.preventDefault(); btns.current[n]?.focus(); };
    if (e.key === "ArrowDown") go(i === last ? 0 : i + 1);
    else if (e.key === "ArrowUp") go(i === 0 ? last : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(last);
  };

  return (
    <div className={cn("divide-y rounded-lg border", cream ? "divide-ink/15 border-ink/15 bg-paper" : "divide-border border-border bg-surface")}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const bid = `${uid}-b${i}`;
        const pid = `${uid}-p${i}`;
        return (
          <div key={bid} data-reveal style={{ ["--i" as string]: i }}>
            <h3 className="m-0 text-base">
              <button
                ref={(el) => { btns.current[i] = el; }}
                id={bid}
                aria-expanded={isOpen}
                aria-controls={pid}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-semibold min-h-[56px]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  cream ? "text-ink" : "text-foreground",
                )}
              >
                {it.q}
                <span aria-hidden="true" className={cn("font-mono text-xl transition-transform duration-300", isOpen && "rotate-45", cream ? "text-ink-accent" : "text-primary")}>+</span>
              </button>
            </h3>
            <div
              id={pid}
              role="region"
              aria-labelledby={bid}
              className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className={cn("px-5 pb-5", cream ? "text-ink-muted" : "text-muted-foreground")}>{it.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
