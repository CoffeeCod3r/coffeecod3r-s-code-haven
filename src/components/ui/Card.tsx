import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & {
  tone?: "dark" | "paper";
  hoverable?: boolean;
  /** kolejność w grupie – opóźnienie wejścia (stagger 70 ms) */
  index?: number;
};

export function Card({ tone = "dark", hoverable = false, index = 0, className, style, ...rest }: Props) {
  return (
    <div
      data-reveal
      style={{ ...style, ["--i" as string]: index }}
      className={cn(
        "rounded-lg p-6 lg:p-8",
        tone === "dark" ? "bg-card text-card-foreground border-t-2 border-primary shadow-warm-sm" : "bg-paper text-ink shadow-warm-cream",
        hoverable && "transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
      {...rest}
    />
  );
}
