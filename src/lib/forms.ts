import { SITE } from "../data/site";

export const FORM_ENDPOINT: string = (import.meta.env.PUBLIC_FORM_ENDPOINT as string) || SITE.formEndpoint;
export const TURNSTILE_SITEKEY: string = (import.meta.env.PUBLIC_TURNSTILE_SITEKEY as string) || "";

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => {
  const t = v.trim();
  return /^[+\d][\d\s().-]*$/.test(t) && t.replace(/\D/g, "").length >= 9 && t.replace(/\D/g, "").length <= 15;
};

// Walidacja po polsku. Zwraca komunikat albo "".
export function checkContact(v: string): string {
  const t = v.trim();
  if (!t) return "Podaj telefon lub e-mail, żebym mógł odpowiedzieć.";
  if (!isEmail(t) && !isPhone(t)) return "To nie wygląda na e-mail ani telefon. Sprawdź zapis (np. jan@firma.pl lub 600 123 456).";
  return "";
}
export const checkRequired = (v: string, msg: string) => (v.trim() ? "" : msg);
export const checkConsent = (ok: boolean) => (ok ? "" : "Zaznacz zgodę. Bez niej nie mogę odpowiedzieć na Twoje zapytanie.");
export function checkUrlOrName(v: string): string {
  const t = v.trim();
  if (t.length < 3) return "Wpisz adres strony (np. mojafirma.pl) albo nazwę firmy z Google.";
  return "";
}

export type Outcome = "sent" | "mailto";

/** Wysyła zgłoszenie JSON na endpoint (Formspree albo Worker). Bez endpointu otwiera program pocztowy. */
export async function sendForm(payload: Record<string, unknown>, mail: { subject: string; body: string }): Promise<Outcome> {
  if (!FORM_ENDPOINT) {
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
    return "mailto";
  }
  const contact = String(payload.contact ?? "");
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...payload, ...(isEmail(contact) ? { email: contact.trim() } : {}), page: location.pathname }),
  });
  if (!res.ok) throw new Error(String(res.status));
  return "sent";
}
