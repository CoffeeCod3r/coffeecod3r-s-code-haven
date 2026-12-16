import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/site";

const PACKAGES = [
  { value: "start", label: "Start (od 390 zł)" },
  { value: "wizytowka", label: "Wizytówka (od 800 zł)" },
  { value: "firma", label: "Firma (od 1500 zł)" },
  { value: "systemy", label: "Systemy i automatyzacje (wycena)" },
  { value: "opieka", label: "Opieka (od 79 zł/mies.)" },
  { value: "nie-wiem", label: "Nie wiem, doradź mi" },
];

const field =
  "w-full min-h-[48px] rounded-md border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok"; text: string } | { kind: "error"; text: string };

export default function ContactForm({ defaultSubject = "", industry = "", defaultPackage = "wizytowka" }: { defaultSubject?: string; industry?: string; defaultPackage?: string }) {
  const [pkg, setPkg] = useState(defaultPackage);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // Przyciski „Zamów…” przy pakietach wybierają pakiet w formularzu.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-package]");
      if (a?.dataset.package) setPkg(a.dataset.package);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("website")) return; // honeypot
    const data = {
      name: String(f.get("name")),
      reply: String(f.get("reply")),
      industry,
      package: PACKAGES.find((p) => p.value === f.get("package"))?.label ?? "",
      message: String(f.get("message")),
      consent: "Zgadzam się na kontakt w sprawie zapytania i przesłanie oferty (RODO).",
    };
    if (SITE.formEndpoint) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ kind: "ok", text: `Dziękuję! Odpowiem ${SITE.reply}.` });
      } catch {
        setStatus({ kind: "error", text: `Nie udało się wysłać. Napisz proszę na ${SITE.email}.` });
      }
      return;
    }
    const body = [`Imię / firma: ${data.name}`, `Kontakt zwrotny: ${data.reply}`, `Pakiet: ${data.package}`, ...(industry ? [`Branża: ${industry}`] : []), "", data.message, "", data.consent].join("\n");
    const subject = defaultSubject || (industry ? `Darmowy szkic: ${industry}` : "Zapytanie o darmowy szkic");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ kind: "ok", text: "Otwieram Twój program pocztowy. Jeśli się nie otworzył, napisz na " + SITE.email + "." });
  };

  const sending = status.kind === "sending";
  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div>
        <label htmlFor="cf-name" className="mb-1 block font-mono text-sm text-muted-foreground">Imię lub nazwa firmy</label>
        <input id="cf-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-reply" className="mb-1 block font-mono text-sm text-muted-foreground">E-mail lub telefon</label>
        <input id="cf-reply" name="reply" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="cf-package" className="mb-1 block font-mono text-sm text-muted-foreground">Pakiet</label>
        <select id="cf-package" name="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className={field}>
          {PACKAGES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1 block font-mono text-sm text-muted-foreground">Czym się zajmujesz i czego potrzebujesz?</label>
        <textarea id="cf-message" name="message" required rows={4} className={field} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label>Nie wypełniaj <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]" />
        <span>
          Zgadzam się na kontakt w sprawie mojego zapytania i przesłanie oferty. Administratorem danych jest Michał „CoffeeCod3r”. Szczegóły w{" "}
          <a href="/polityka-prywatnosci" className="text-primary underline">polityce prywatności</a>.
        </span>
      </label>
      <Button type="submit" size="lg" loading={sending} className="w-full">
        {sending ? "Wysyłanie…" : "Zamów darmowy szkic"}
      </Button>
      <p role="status" aria-live="polite" className={`min-h-[1.5rem] text-sm ${status.kind === "error" ? "text-destructive" : "text-terminal-green"}`}>
        {status.kind === "ok" || status.kind === "error" ? status.text : ""}
      </p>
    </form>
  );
}
