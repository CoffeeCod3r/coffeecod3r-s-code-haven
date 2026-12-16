import { useEffect, useRef, useState, type ReactNode } from "react";
import { TURNSTILE_SITEKEY } from "@/lib/forms";

export const fieldCls =
  "w-full min-h-[48px] rounded-md border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring aria-[invalid=true]:border-destructive";

export function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-mono text-sm text-muted-foreground">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

/** Pole-pułapka dla botów (ukryte dla ludzi i czytników ekranu). */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>Nie wypełniaj tego pola <input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void }; } }

/**
 * Cloudflare Turnstile ładowany dopiero, gdy użytkownik zacznie wypełniać formularz (nie spowalnia strony).
 * Bez PUBLIC_TURNSTILE_SITEKEY wyłączony: zostaje honeypot i pułapka czasowa.
 */
export function useTurnstile() {
  const enabled = !!TURNSTILE_SITEKEY;
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string>();
  const [token, setToken] = useState("");
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  const start = () => {
    if (!enabled || started.current) return;
    started.current = true;
    const render = () => {
      if (!box.current || !window.turnstile) return;
      widget.current = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITEKEY, theme: "dark", language: "pl",
        callback: (t: string) => { setToken(t); setFailed(false); },
        "expired-callback": () => setToken(""),
        "error-callback": () => setFailed(true),
      });
    };
    if (window.turnstile) return render();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true; s.onload = render; s.onerror = () => setFailed(true);
    document.head.appendChild(s);
  };
  const reset = () => { setToken(""); if (widget.current) window.turnstile?.reset(widget.current); };
  return { enabled, box, token, failed, start, reset };
}

/** Animowana filiżanka z parą (stan „wysłano”). Animacje wyłącza prefers-reduced-motion (global.css). */
export function SentCup({ title, text }: { title: string; text: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center py-8 text-center">
      <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true" className="cup-pop">
        <g fill="none" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round">
          <path className="steam steam-1" d="M45 38c-6-8 6-12 0-20" />
          <path className="steam steam-2" d="M60 38c-6-8 6-12 0-20" />
          <path className="steam steam-3" d="M75 38c-6-8 6-12 0-20" />
          <path d="M28 52h64v22a24 24 0 0 1-24 24H52a24 24 0 0 1-24-24z" fill="hsl(var(--primary) / .18)" />
          <path d="M92 58h6a10 10 0 0 1 0 20h-8" />
          <path d="M22 106h76" />
        </g>
        <path className="cup-check" d="M50 76l8 8 14-16" fill="none" stroke="hsl(var(--terminal-green))" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="mt-2 font-display text-step-2">{title}</p>
      <p className="mt-2 text-muted-foreground">{text}</p>
    </div>
  );
}
