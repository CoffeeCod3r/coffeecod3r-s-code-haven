import { SITE } from "../data/site";

const digits = (s: string) => s.replace(/[^\d+]/g, "");
const wa = SITE.whatsapp.replace(/\D/g, "");

// Linki „klient sam inicjuje kontakt”. Puste = nie ma przycisku.
export const contactLinks = {
  tel: SITE.phone ? `tel:${digits(SITE.phone)}` : "",
  whatsapp: wa ? `https://wa.me/${wa}?text=${encodeURIComponent("Dzień dobry, piszę w sprawie strony dla mojej firmy.")}` : "",
  messenger: SITE.messenger ? `https://m.me/${SITE.messenger}` : "",
  mail: `mailto:${SITE.email}`,
};
