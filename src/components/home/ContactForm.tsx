import { useEffect, useRef, useState, type FormEvent } from "react";
import { navigate } from "astro:transitions/client";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/site";
import { CONSENT_CONTACT, rodoShort } from "@/data/legal";
import { track } from "@/lib/analytics";
import { checkConsent, checkContact, checkRequired, sendForm } from "@/lib/forms";
import { Field, Honeypot, SentCup, fieldCls, useTurnstile } from "@/components/forms/shared";

export const PACKAGES = [
  { value: "start", label: "Start", price: "od 390 zł" },
  { value: "wizytowka", label: "Wizytówka", price: "od 800 zł" },
  { value: "firma", label: "Firma", price: "od 1500 zł" },
  { value: "systemy", label: "Systemy i automatyzacje", price: "wycena" },
  { value: "opieka", label: "Opieka", price: "od 79 zł/mies." },
  { value: "nie-wiem", label: "Nie wiem, doradź mi", price: "" },
];
export const INDUSTRIES = [
  { value: "gastronomia", label: "Gastronomia (restauracja, kawiarnia, bar)" },
  { value: "barber", label: "Barber, fryzjer" },
  { value: "beauty", label: "Salon beauty, kosmetyczka, paznokcie" },
  { value: "warsztat", label: "Warsztat, mechanik" },
  { value: "fachowiec", label: "Fachowiec (hydraulik, elektryk, budowlaniec)" },
  { value: "kancelaria", label: "Kancelaria, biuro, usługi dla firm" },
  { value: "sklep", label: "Sklep, usługi lokalne" },
  { value: "inna", label: "Inna branża" },
];

type Errors = Partial<Record<"name" | "contact" | "consent" | "captcha" | "send", string>>;

export default function ContactForm({ defaultPackage = "wizytowka", defaultIndustry = "" }: { defaultPackage?: string; defaultIndustry?: string }) {
  const [pkg, setPkg] = useState(defaultPackage);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailto">("idle");
  const opened = useRef(Date.now());
  const ts = useTurnstile();

  // Przyciski „Zamów…” przy pakietach wybierają pakiet w formularzu.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-package]");
      if (a?.dataset.package) setPkg(a.dataset.package);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const finish = (kind: "sent" | "mailto", real = false) => {
    setState(kind);
    if (kind === "sent") {
      if (real) track("formularz_wyslany");
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => navigate("/dziekuje"), reduced ? 900 : 2300);
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const next: Errors = {
      name: checkRequired(String(f.get("name")), "Wpisz imię lub nazwę firmy."),
      contact: checkContact(String(f.get("contact"))),
      consent: checkConsent(f.get("consent") === "on"),
    };
    if (ts.enabled && !ts.token) next.captcha = ts.failed ? "Nie udało się załadować weryfikacji antyspamowej. Odśwież stronę lub napisz na " + SITE.email : "Poczekaj chwilę na zakończenie weryfikacji antyspamowej.";
    const bad = Object.entries(next).filter(([, v]) => v);
    setErrors(Object.fromEntries(bad));
    if (bad.length) { form.querySelector<HTMLElement>(`[name="${bad[0][0]}"]`)?.focus(); return; }

    // Boty: wypełnione ukryte pole albo wysyłka szybciej niż w 1,5 s. Udajemy sukces, nic nie wysyłając.
    if (f.get("website") || Date.now() - opened.current < 1500) return finish("sent");

    const pkgLabel = PACKAGES.find((p) => p.value === f.get("package"));
    const industry = INDUSTRIES.find((i) => i.value === f.get("industry"))?.label ?? "";
    const data = {
      type: "szkic",
      name: String(f.get("name")), company: String(f.get("company") ?? ""), contact: String(f.get("contact")),
      industry, package: pkgLabel ? `${pkgLabel.label} ${pkgLabel.price}`.trim() : "", message: String(f.get("message") ?? ""),
      consent: true, consentText: CONSENT_CONTACT, "cf-turnstile-response": ts.token,
    };
    const body = [`Imię: ${data.name}`, `Firma: ${data.company}`, `Kontakt: ${data.contact}`, `Branża: ${industry}`, `Pakiet: ${data.package}`, "", data.message, "", CONSENT_CONTACT].join("\n");
    setState("sending");
    try {
      finish(await sendForm(data, { subject: `Darmowy szkic${industry ? `: ${industry}` : ""}`, body }), true);
    } catch {
      setState("idle"); ts.reset();
      setErrors({ send: `Nie udało się wysłać. Spróbuj jeszcze raz albo napisz na ${SITE.email}.` });
    }
  };

  if (state === "sent") return <SentCup title="Wysłano!" text={`Odezwę się ${SITE.reply}. Za chwilę przeniosę Cię na stronę z podsumowaniem.`} />;
  if (state === "mailto") return <p role="status" className="py-6 text-terminal-green">Otwieram Twój program pocztowy. Jeśli się nie otworzył, napisz na {SITE.email}.</p>;

  const sending = state === "sending";
  const err = (k: keyof Errors) => errors[k];
  return (
    <form onSubmit={onSubmit} onFocus={ts.start} noValidate className="relative space-y-5" aria-label="Formularz kontaktowy">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Imię" error={err("name")}>
          <input id="cf-name" name="name" autoComplete="given-name" className={fieldCls} aria-invalid={!!err("name")} aria-describedby={err("name") ? "cf-name-err" : undefined} />
        </Field>
        <Field id="cf-company" label="Nazwa firmy (opcjonalnie)">
          <input id="cf-company" name="company" autoComplete="organization" className={fieldCls} />
        </Field>
      </div>
      <Field id="cf-contact" label="Telefon lub e-mail" hint="Wystarczy jedno z dwóch." error={err("contact")}>
        <input id="cf-contact" name="contact" autoComplete="email" inputMode="email" className={fieldCls} aria-invalid={!!err("contact")} aria-describedby={err("contact") ? "cf-contact-err" : "cf-contact-hint"} />
      </Field>
      <Field id="cf-industry" label="Branża">
        <select id="cf-industry" name="industry" defaultValue={defaultIndustry} className={fieldCls}>
          <option value="">Wybierz z listy</option>
          {INDUSTRIES.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
        </select>
      </Field>

      <fieldset>
        <legend className="mb-2 block font-mono text-sm text-muted-foreground">Czego potrzebujesz?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PACKAGES.map((p) => (
            <label key={p.value} className="relative block cursor-pointer">
              <input type="radio" name="package" value={p.value} checked={pkg === p.value} onChange={() => setPkg(p.value)} className="peer sr-only" />
              <span className="flex min-h-[48px] items-center justify-between gap-3 rounded-md border border-border bg-surface-2 px-4 py-3 text-sm transition-colors peer-checked:border-primary peer-checked:bg-primary/15 peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                <span className="text-foreground">{p.label}</span>
                {p.price && <span className="font-mono text-xs text-muted-foreground">{p.price}</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="cf-message" label="Wiadomość (opcjonalnie)">
        <textarea id="cf-message" name="message" rows={4} className={fieldCls} placeholder="Czym się zajmujesz? Czy masz już stronę?" />
      </Field>

      <Honeypot />
      <div>
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]" aria-invalid={!!err("consent")} aria-describedby={err("consent") ? "cf-consent-err" : undefined} />
          <span>{CONSENT_CONTACT} <a href="/polityka-prywatnosci" className="text-primary underline">Polityka prywatności</a>.</span>
        </label>
        {err("consent") && <p id="cf-consent-err" role="alert" className="mt-1 text-sm text-destructive">{err("consent")}</p>}
      </div>
      <p className="text-xs text-muted-foreground">{rodoShort("Michał „CoffeeCod3r”")}</p>

      {ts.enabled && <div><div ref={ts.box} />{err("captcha") && <p role="alert" className="mt-1 text-sm text-destructive">{err("captcha")}</p>}</div>}

      <Button type="submit" size="lg" loading={sending} className="w-full">{sending ? "Wysyłanie…" : "Zamów darmowy szkic"}</Button>
      <p role="alert" className="min-h-[1.25rem] text-sm text-destructive">{err("send")}</p>
    </form>
  );
}
