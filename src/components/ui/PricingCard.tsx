import { type ReactNode } from "react";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  price: string;
  note?: string;
  description?: ReactNode;
  features: string[];
  cta?: { label: string; href: string; package?: string };
  featured?: boolean;
  /** tekst wyróżnienia (domyślnie „Polecany”) */
  badge?: string;
  id?: string;
  index?: number;
};

// Karta pakietu na jasnej sekcji „krem”. Renderowana statycznie; tilt robi mały skrypt w Base.astro (data-tilt).
export function PricingCard({ name, price, note, description, features, cta, featured = false, badge = "Polecany", id, index = 0 }: Props) {
  return (
    <div id={id} data-reveal style={{ ["--i" as string]: index, perspective: 900 }} className="h-full scroll-mt-24">
      <div
        data-tilt
        className={cn(
          "relative flex h-full flex-col rounded-lg bg-paper p-6 text-ink lg:p-8",
          featured ? "shadow-warm-cream ring-2 ring-primary" : "shadow-warm-cream ring-1 ring-ink/10",
        )}
      >
        {featured && (
          <Badge tone="accent" className="absolute -top-3 left-6 !border-primary !bg-primary !text-primary-foreground">
            {badge}
          </Badge>
        )}
        <h3 className="text-step-2">{name}</h3>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-step-4 font-semibold leading-none">{price}</span>
          {note && <span className="text-sm text-ink-muted">{note}</span>}
        </p>
        {description && <p className="mt-3 text-ink-muted">{description}</p>}
        <ul className="mt-6 space-y-3 text-sm">
          {features.map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden="true" className="font-mono text-ink-accent">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
        {cta && (
          <div className="mt-8 pt-2 mt-auto">
            <Button href={cta.href} data-package={cta.package} variant={featured ? "primary" : "secondary"} className={cn("w-full", !featured && "!border-ink-accent !text-ink-accent")}>
              {cta.label}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
