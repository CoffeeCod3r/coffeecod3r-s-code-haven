/**
 * Cloudflare Worker: odbiera formularz (JSON) ze strony, sprawdza Turnstile i wysyła e-mail przez Resend.
 * To plik-przykład: nie jest częścią buildu strony. Wdrożenie: `npx wrangler deploy workers/contact-worker.js --name coffeecod3r-form`
 *
 * Sekrety i zmienne (wrangler secret put ... / panel Cloudflare), NIGDY w repozytorium:
 *   TURNSTILE_SECRET  – tajny klucz Turnstile (jeśli nie ustawiony, weryfikacja jest pomijana)
 *   RESEND_API_KEY    – klucz API Resend
 *   TO_EMAIL          – adres, na który mają przychodzić zgłoszenia
 *   FROM_EMAIL        – nadawca zweryfikowany w Resend, np. "Formularz <formularz@twojadomena.pl>"
 *   ALLOWED_ORIGIN    – adres strony, np. https://coffeecod3r.dev
 * Po wdrożeniu wpisz adres Workera w PUBLIC_FORM_ENDPOINT (.env.example) i klucz witryny w PUBLIC_TURNSTILE_SITEKEY.
 */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors } });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ ok: false }, 405);
    if (env.ALLOWED_ORIGIN && request.headers.get("Origin") !== env.ALLOWED_ORIGIN) return json({ ok: false }, 403);

    let d;
    try { d = await request.json(); } catch { return json({ ok: false }, 400); }
    if (d.website) return json({ ok: true }); // honeypot
    if (!d.consent || !d.contact) return json({ ok: false, error: "Brak zgody lub kontaktu" }, 422);

    if (env.TURNSTILE_SECRET) {
      const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: d["cf-turnstile-response"] || "", remoteip: request.headers.get("CF-Connecting-IP") || "" }),
      });
      if (!(await r.json()).success) return json({ ok: false, error: "Weryfikacja antyspamowa nie powiodła się" }, 403);
    }

    const rows = [["Typ", d.type], ["Imię", d.name], ["Firma", d.company], ["Kontakt", d.contact], ["Branża", d.industry], ["Pakiet", d.package], ["Strona/firma (audyt)", d.target], ["PageSpeed", d.pagespeed ? JSON.stringify(d.pagespeed) : ""], ["Wiadomość", d.message], ["Zgoda", d.consentText], ["Podstrona", d.page]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.FROM_EMAIL, to: [env.TO_EMAIL],
        reply_to: /^[^\s@]+@[^\s@]+$/.test(d.contact) ? d.contact : undefined,
        subject: d.type === "audyt" ? "Nowy wniosek o audyt" : "Nowe zapytanie o szkic",
        html: `<table cellpadding="6">${rows}</table>`,
      }),
    });
    return res.ok ? json({ ok: true }) : json({ ok: false }, 502);
  },
};
