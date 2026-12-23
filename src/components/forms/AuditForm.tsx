import { useEffect, useRef, useState, type FormEvent } from "react";
import { navigate } from "astro:transitions/client";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/site";
import { CONSENT_AUDIT, rodoShort } from "@/data/legal";
import { track } from "@/lib/analytics";
import { checkConsent, checkRequired, checkUrlOrName, isEmail, sendForm } from "@/lib/forms";
import { Field, Honeypot, SentCup, fieldCls, useTurnstile } from "./shared";

const PSI_KEY = (import.meta.env.PUBLIC_PSI_KEY as string) || "";
type Scores = { performance: number; accessibility: number; "best-practices": number; seo: number };
const LABELS: Record<keyof Scores, string> = { performance: "Szybkość", accessibility: "Dostępność", "best-practices": "Dobre praktyki", seo: "Widoczność w Google" };

const looksLikeUrl = (v: string) => /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim());
const toUrl = (v: string) => (/^https?:\/\//i.test(v.trim()) ? v.trim() : `https://${v.trim()}`);

function Gauge({ label, score }: { label: string; score: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t); }, []);
  const pct = Math.round(score * 100);
  const r = 34, c = 2 * Math.PI * r;
  const color = pct >= 90 ? "hsl(var(--terminal-green))" : pct >= 50 ? "hsl(var(--primary))" : "hsl(var(--destructive))";
  return (
    <div className="flex flex-col items-center text-center" role="img" aria-label={`${label}: ${pct} na 100`}>
      <svg viewBox="0 0 80 80" width="88" height="88" aria-hidden="true">
        <circle cx="40" cy="40" r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="7" />
        <circle className="gauge-arc" cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={on ? c * (1 - score) : c} transform="rotate(-90 40 40)" />
        <text x="40" y="46" textAnchor="middle" fontSize="20" fontWeight="600" fill="hsl(var(--foreground))" fontFamily="JetBrains Mono, monospace">{pct}</text>
      </svg>
      <span className="mt-1 text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

type Errors = Partial<Record<"target" | "email" | "consent" | "captcha" | "send", string>>;

export default function AuditForm() {
  const [target, setTarget] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailto">("idle");
  const [psi, setPsi] = useState<{ status: "idle" | "loading" | "ok" | "error"; scores?: Scores; msg?: string }>({ status: "idle" });
  const opened = useRef(Date.now());
  const abort = useRef<AbortController>();
  const ts = useTurnstile();
  const canPsi = looksLikeUrl(target);

  const runPsi = async () => {
    if (!canPsi) return;
    abort.current?.abort();
    const ctl = (abort.current = new AbortController());
    const timer = setTimeout(() => ctl.abort(), 60000);
    setPsi({ status: "loading" });
    try {
      const cats = ["performance", "accessibility", "best-practices", "seo"].map((c) => `category=${c}`).join("&");
      const url = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(toUrl(target))}&strategy=mobile&${cats}${PSI_KEY ? `&key=${PSI_KEY}` : ""}`;
      const res = await fetch(url, { signal: ctl.signal });
      if (res.status === 429) throw new Error("limit");
      if (!res.ok) throw new Error("http");
      const j = await res.json();
      const c = j.lighthouseResult?.categories;
      if (!c) throw new Error("data");
      setPsi({ status: "ok", scores: { performance: c.performance.score, accessibility: c.accessibility.score, "best-practices": c["best-practices"].score, seo: c.seo.score } });
    } catch (e) {
      if (ctl.signal.aborted && !(e instanceof Error && e.message === "limit")) { setPsi({ status: "error", msg: "Test trwał zbyt długo. Wyślij formularz, a sprawdzę stronę sam." }); return; }
      setPsi({ status: "error", msg: (e as Error).message === "limit" ? "Google chwilowo ogranicza liczbę testów. Wyślij formularz, a sprawdzę stronę sam." : "Nie udało się sprawdzić tej strony. Wyślij formularz, a sprawdzę ją sam." });
    } finally { clearTimeout(timer); }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")).trim();
    const next: Errors = {
      target: checkUrlOrName(target),
      email: !email ? "Podaj e-mail, na który wyślę wynik." : !isEmail(email) ? "To nie wygląda na e-mail. Sprawdź zapis (np. jan@firma.pl)." : "",
      consent: checkConsent(f.get("consent") === "on"),
    };
    if (ts.enabled && !ts.token) next.captcha = ts.failed ? "Nie udało się załadować weryfikacji antyspamowej. Odśwież stronę lub napisz na " + SITE.email : "Poczekaj chwilę na zakończenie weryfikacji antyspamowej.";
    const bad = Object.entries(next).filter(([, v]) => v);
    setErrors(Object.fromEntries(bad));
    if (bad.length) { e.currentTarget.querySelector<HTMLElement>(`[name="${bad[0][0] === "captcha" ? "email" : bad[0][0]}"]`)?.focus(); return; }

    const done = (k: "sent" | "mailto", real = false) => {
      setState(k);
      if (k === "sent" && real) track("audyt_wyslany");
      if (k === "sent") setTimeout(() => navigate("/dziekuje?typ=audyt"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 900 : 2300);
    };
    if (f.get("website") || Date.now() - opened.current < 1500) return done("sent");

    const data = {
      type: "audyt", target: target.trim(), contact: email, name: "", consent: true, consentText: CONSENT_AUDIT, "cf-turnstile-response": ts.token,
      pagespeed: psi.scores ? Object.fromEntries(Object.entries(psi.scores).map(([k, v]) => [k, Math.round(v * 100)])) : undefined,
    };
    const body = [`Strona / firma: ${data.target}`, `E-mail: ${email}`, psi.scores ? `PageSpeed (mobile): ${JSON.stringify(data.pagespeed)}` : "", "", CONSENT_AUDIT].filter(Boolean).join("\n");
    setState("sending");
    try { done(await sendForm(data, { subject: "Darmowy audyt strony", body }), true); }
    catch { setState("idle"); ts.reset(); setErrors({ send: `Nie udało się wysłać. Spróbuj jeszcze raz albo napisz na ${SITE.email}.` }); }
  };

  if (state === "sent") return <SentCup title="Zlecenie przyjęte!" text="Wynik audytu wyślę w ciągu 48 h. Za chwilę przeniosę Cię na stronę z podsumowaniem." />;
  if (state === "mailto") return <p role="status" className="py-6 text-terminal-green">Otwieram Twój program pocztowy. Jeśli się nie otworzył, napisz na {SITE.email}.</p>;

  return (
    <form onSubmit={onSubmit} onFocus={ts.start} noValidate className="relative space-y-5" aria-label="Formularz darmowego audytu">
      <Field id="au-target" label="Adres strony lub nazwa firmy w Google" hint="Np. mojafirma.pl albo „Barber Opole, ul. Przykładowa”." error={errors.target}>
        <input id="au-target" name="target" value={target} onChange={(e) => { setTarget(e.target.value); if (psi.status !== "idle") setPsi({ status: "idle" }); }}
          autoComplete="url" className={fieldCls} aria-invalid={!!errors.target} aria-describedby={errors.target ? "au-target-err" : "au-target-hint"} />
      </Field>

      <div className="rounded-lg border border-border bg-surface p-4">
        <p className="text-sm text-muted-foreground">Masz stronę? Sprawdź jej szybkość na telefonie od razu. To opcjonalne. Adres strony zostanie wysłany do Google PageSpeed Insights.</p>
        <Button type="button" variant="secondary" className="mt-3" onClick={runPsi} disabled={!canPsi} loading={psi.status === "loading"}>
          {psi.status === "loading" ? "Sprawdzam (do 30 s)…" : "Sprawdź szybkość teraz"}
        </Button>
        <div aria-live="polite">
          {psi.status === "ok" && psi.scores && (
            <div className="mt-5">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {(Object.keys(LABELS) as (keyof Scores)[]).map((k) => <Gauge key={k} label={LABELS[k]} score={psi.scores![k]} />)}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Wynik wstępny z testu na telefonie (Google PageSpeed Insights). W audycie pokażę, co konkretnie poprawić.</p>
            </div>
          )}
          {psi.status === "error" && <p className="mt-3 text-sm text-destructive">{psi.msg}</p>}
        </div>
      </div>

      <Field id="au-email" label="E-mail, na który wyślę wynik" error={errors.email}>
        <input id="au-email" name="email" type="email" autoComplete="email" className={fieldCls} aria-invalid={!!errors.email} aria-describedby={errors.email ? "au-email-err" : undefined} />
      </Field>

      <Honeypot />
      <div>
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]" aria-invalid={!!errors.consent} />
          <span>{CONSENT_AUDIT} <a href="/polityka-prywatnosci" className="text-primary underline">Polityka prywatności</a>.</span>
        </label>
        {errors.consent && <p role="alert" className="mt-1 text-sm text-destructive">{errors.consent}</p>}
      </div>
      <p className="text-xs text-muted-foreground">{rodoShort("Michał „CoffeeCod3r”")}</p>

      {ts.enabled && <div><div ref={ts.box} />{errors.captcha && <p role="alert" className="mt-1 text-sm text-destructive">{errors.captcha}</p>}</div>}

      <Button type="submit" size="lg" loading={state === "sending"} className="w-full">{state === "sending" ? "Wysyłanie…" : "Poproszę o darmowy audyt"}</Button>
      <p role="alert" className="min-h-[1.25rem] text-sm text-destructive">{errors.send}</p>
    </form>
  );
}
