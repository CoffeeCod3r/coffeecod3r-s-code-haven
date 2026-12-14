import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "btn inline-flex items-center justify-center gap-2 rounded-md font-mono text-sm font-semibold " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
  "disabled:opacity-60 disabled:cursor-not-allowed aria-disabled:opacity-60";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "border border-primary text-primary hover:bg-primary/10",
  ghost: "text-foreground hover:bg-surface-2",
};
const sizes: Record<Size, string> = { md: "px-6 py-3 min-h-[44px]", lg: "px-8 py-4 min-h-[52px] text-base" };

type Common = { variant?: Variant; size?: Size; loading?: boolean; children?: ReactNode; className?: string };
type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common> & { href?: undefined };
type AsLink = Common & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common> & { href: string };

export function Button(props: AsButton | AsLink) {
  const { variant = "primary", size = "md", loading = false, className, children, ...rest } = props as Common & Record<string, any>;
  const cls = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {loading && <span className="spinner" aria-hidden="true" />}
      <span>{children}</span>
      {loading && <span className="sr-only">Ładowanie…</span>}
    </>
  );
  if ("href" in rest && rest.href) {
    return (
      <a {...rest} className={cls} aria-disabled={loading || undefined} aria-busy={loading || undefined}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...rest} className={cls} disabled={loading || rest.disabled} aria-busy={loading || undefined}>
      {content}
    </button>
  );
}
