// Zdarzenia bez cookies. Działa z Umami i Plausible; bez nich nic nie robi. Nie wysyłamy żadnych danych z formularzy.
export type EventName = "klik_darmowy_szkic" | "formularz_wyslany" | "klik_telefon" | "audyt_wyslany";

type W = Window & { umami?: { track: (n: string) => void }; plausible?: (n: string) => void };

export function track(name: EventName) {
  const w = window as W;
  w.umami?.track(name);
  w.plausible?.(name);
}

let ready = false;
export function initTracking() {
  if (ready) return; // ClientRouter nie przeładowuje strony, więc wystarczy raz
  ready = true;
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href") ?? "";
    if (href.startsWith("tel:")) track("klik_telefon");
    else if (/darmowy szkic/i.test(a.textContent ?? "")) track("klik_darmowy_szkic");
  }, { capture: true });
}
