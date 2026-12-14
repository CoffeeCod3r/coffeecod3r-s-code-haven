import { cn } from "@/lib/utils";

type Props = {
  quote: string;
  author: string;
  role?: string;
  /** Skąd pochodzi opinia (np. link do wizytówki Google, wiadomość od klienta). Bez źródła komponent się nie wyświetla. */
  source?: string;
  sourceUrl?: string;
  /** Tylko do podglądu na /design – pokazuje opinię z oznaczeniem „scenka ilustracyjna”. */
  demo?: boolean;
  tone?: "dark" | "paper";
  index?: number;
};

// Ukryty, dopóki nie ma prawdziwej opinii z podanym źródłem. Zero wymyślonych opinii.
export function Testimonial({ quote, author, role, source, sourceUrl, demo = false, tone = "dark", index = 0 }: Props) {
  if (!demo && !(source && source.trim() && quote.trim() && author.trim())) return null;
  return (
    <figure
      data-reveal
      style={{ ["--i" as string]: index }}
      className={cn("rounded-lg p-6 lg:p-8", tone === "dark" ? "bg-card shadow-warm-sm" : "bg-paper text-ink shadow-warm-cream")}
    >
      {demo && (
        <p className={cn("mb-3 font-mono text-xs", tone === "dark" ? "text-terminal-green" : "text-ink-accent")}>scenka ilustracyjna – to nie jest prawdziwa opinia</p>
      )}
      <blockquote className="font-display text-step-1 leading-snug">„{quote}”</blockquote>
      <figcaption className={cn("mt-4 text-sm", tone === "dark" ? "text-muted-foreground" : "text-ink-muted")}>
        <span className={tone === "dark" ? "text-foreground" : "text-ink"}>{author}</span>
        {role && <> · {role}</>}
        {source && (
          <>
            {" · "}źródło:{" "}
            {sourceUrl ? <a href={sourceUrl} rel="noopener noreferrer" className="underline">{source}</a> : source}
          </>
        )}
      </figcaption>
    </figure>
  );
}
