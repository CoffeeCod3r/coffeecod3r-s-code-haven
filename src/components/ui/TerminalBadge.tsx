import { cn } from "@/lib/utils";

export function TerminalBadge({ text = "hello_firmo.js", className, caret = true }: { text?: string; className?: string; caret?: boolean }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-terminal-green/30 bg-surface px-3 py-1 font-mono text-sm text-terminal-green", className)}>
      <span aria-hidden="true" className="mr-2 opacity-70">&gt;</span>
      {text}
      {caret && <span className="caret" aria-hidden="true" />}
    </span>
  );
}
