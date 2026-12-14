import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  default: "border-border text-muted-foreground bg-surface",
  accent: "border-primary/50 text-primary bg-primary/10",
  green: "border-terminal-green/40 text-terminal-green bg-terminal-green/10",
  cream: "border-ink-accent/40 text-ink-accent bg-paper",
} as const;

export function Badge({ tone = "default", children, className }: { tone?: keyof typeof tones; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs", tones[tone], className)}>
      {children}
    </span>
  );
}
