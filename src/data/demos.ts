// Dema branżowe: wszystkie to PROJEKTY DEMONSTRACYJNE (fikcyjne firmy, przykładowe ceny). Strony: /demo/[slug].
export interface Demo {
  slug: string; name: string; accent: string; cta: string; items: string[];
  business: string; tagline: string; service: string; // service = slug usługi powiązanej
  menuTitle: string; menu: { name: string; price: string; note?: string }[];
  hours: string[]; about: string;
}
export const demos: Demo[] = [
  { slug: "kebab-menu-qr", name: "Kebab z menu QR", accent: "#7bd88f", cta: "Zobacz menu", items: ["Kebab w picie", "Kebab w bułce", "Zestawy"],
    business: "Kebab Demo", tagline: "Menu na telefonie. Skanujesz kod, wybierasz, zamawiasz przy ladzie.", service: "menu-qr-dla-restauracji",
    menuTitle: "Menu", menu: [{ name: "Kebab w picie", price: "00 zł", note: "mięso, surówka, sos do wyboru" }, { name: "Kebab w bułce", price: "00 zł" }, { name: "Falafel", price: "00 zł", note: "opcja wegetariańska" }, { name: "Zestaw z frytkami", price: "00 zł" }, { name: "Napoje", price: "00 zł" }],
    hours: ["pon.–czw. 11:00–22:00", "pt.–sob. 11:00–24:00", "niedz. 12:00–21:00"], about: "To przykład menu QR. Goście skanują kod ze stolika, a Ty zmieniasz ceny w jednym miejscu." },
  { slug: "barber", name: "Barber", accent: "#c8773a", cta: "Umów wizytę", items: ["Strzyżenie", "Broda", "Combo"],
    business: "Barber Demo", tagline: "Cennik, godziny i rezerwacja w jednym miejscu.", service: "strony-dla-salonow-beauty",
    menuTitle: "Cennik", menu: [{ name: "Strzyżenie", price: "00 zł" }, { name: "Broda", price: "00 zł" }, { name: "Combo: włosy i broda", price: "00 zł" }, { name: "Strzyżenie dziecka", price: "00 zł" }],
    hours: ["pon.–pt. 10:00–19:00", "sob. 10:00–15:00", "niedz. zamknięte"], about: "Przycisk „Umów wizytę” prowadzi do Twojego kalendarza, np. w Booksy." },
  { slug: "mechanik", name: "Mechanik", accent: "#5f9bd8", cta: "Zadzwoń", items: ["Przegląd", "Wymiana oleju", "Diagnostyka"],
    business: "Warsztat Demo", tagline: "Co naprawiamy, gdzie jesteśmy i jak się z nami skontaktować.", service: "strony-dla-warsztatow-i-fachowcow",
    menuTitle: "Usługi", menu: [{ name: "Przegląd techniczny", price: "od 00 zł" }, { name: "Wymiana oleju i filtrów", price: "od 00 zł" }, { name: "Diagnostyka komputerowa", price: "od 00 zł" }, { name: "Wymiana opon", price: "od 00 zł" }],
    hours: ["pon.–pt. 8:00–17:00", "sob. 8:00–13:00"], about: "Klient widzi listę usług i dzwoni jednym kliknięciem. Zakres prac opisujesz sam." },
  { slug: "salon-paznokci", name: "Salon paznokci", accent: "#c76f8a", cta: "Zarezerwuj termin", items: ["Manicure hybrydowy", "Stylizacja", "Pedicure"],
    business: "Paznokcie Demo", tagline: "Galeria prac, cennik i szybka rezerwacja terminu.", service: "strony-dla-salonow-beauty",
    menuTitle: "Cennik", menu: [{ name: "Manicure hybrydowy", price: "00 zł" }, { name: "Stylizacja żelowa", price: "00 zł" }, { name: "Pedicure", price: "00 zł" }, { name: "Zdobienia", price: "od 00 zł" }],
    hours: ["wt.–pt. 10:00–19:00", "sob. 9:00–14:00"], about: "Galeria Twoich prac i przycisk rezerwacji. Zdjęcia dostarczasz Ty." },
  { slug: "hydraulik", name: "Hydraulik", accent: "#4fb6c9", cta: "Zadzwoń", items: ["Awarie", "Instalacje", "Wycena"],
    business: "Hydraulik Demo", tagline: "Pomoc przy awariach i instalacjach w Opolu i okolicy.", service: "strony-dla-warsztatow-i-fachowcow",
    menuTitle: "Zakres prac", menu: [{ name: "Awarie i przecieki", price: "wycena" }, { name: "Instalacje wodno-kanalizacyjne", price: "wycena" }, { name: "Montaż armatury", price: "wycena" }, { name: "Ogrzewanie podłogowe", price: "wycena" }],
    hours: ["pon.–pt. 7:00–18:00", "awarie: telefon"], about: "Klient opisuje problem w formularzu wyceny, a Ty odpowiadasz, gdy masz wolną chwilę." },
];
