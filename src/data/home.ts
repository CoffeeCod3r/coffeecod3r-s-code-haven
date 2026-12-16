// Treści strony głównej (PL). Edytuj tutaj – komponenty tylko je wyświetlają.
// Zasada: zero wymyślonych opinii, wyników i liczb klientów.
import { SITE } from "./site";

export const trust = [
  "INF.03 ✓",
  "INF.04 ✓",
  "2 praktyki zawodowe",
  "Systemy dla kancelarii i agencji eventowej",
  `Odpowiedź ${SITE.reply.replace(" w dni robocze", "")}`,
];

export const problems = [
  {
    problem: "Klienci szukają Cię w Google, a znajdują konkurencję.",
    solution: "Uzupełniam profil firmy w Google i robię szybką stronę, którą Google widzi. Klient widzi Twój numer, godziny i mapę w kilka sekund.",
    link: { label: "Zobacz pakiet Start", href: "#pakiet-start" },
  },
  {
    problem: "Rezerwacje przez telefon zjadają Ci dzień.",
    solution: "Klient rezerwuje termin sam, przez stronę. Ty dostajesz powiadomienie, a telefon przestaje przerywać Ci pracę.",
    link: { label: "Zobacz systemy i automatyzacje", href: "#pakiet-systemy" },
  },
  {
    problem: "Tabelki w Excelu się rozjeżdżają.",
    solution: "Zamieniam Excela w prosty system w przeglądarce. Jedna wersja danych, uprawnienia dla każdej osoby w zespole.",
    link: { label: "Zobacz, jak to wygląda", href: "#realizacje" },
  },
];

export const packages = [
  {
    id: "pakiet-start", key: "start", name: "Start", price: "od 390 zł",
    description: "Dla firm, które chcą, żeby klienci je znaleźli.",
    features: ["Uzupełniony profil firmy w Google", "Menu QR do zeskanowania telefonem", "Kod QR gotowy do wydruku", "Stały termin w umowie", "2 rundy poprawek"],
  },
  {
    id: "pakiet-wizytowka", key: "wizytowka", name: "Wizytówka", price: "od 800 zł", featured: true,
    description: "Jedna szybka strona z ofertą i kontaktem.",
    features: ["Jedna szybka strona, którą widzi Google", "Oferta, godziny, mapa i kontakt", "Dobrze wygląda na telefonie", "Domena i dostępy na Ciebie", "Stały termin w umowie", "2 rundy poprawek"],
  },
  {
    id: "pakiet-firma", key: "firma", name: "Firma", price: "od 1500 zł",
    description: "Dla firm, które chcą pokazać więcej.",
    features: ["3–5 podstron: oferta, o nas, cennik, kontakt", "Układ dopasowany do Twojej branży", "Formularz kontaktowy", "Domena i dostępy na Ciebie", "Stały termin w umowie", "2 rundy poprawek"],
  },
  {
    id: "pakiet-systemy", key: "systemy", name: "Systemy i automatyzacje", price: "wycena",
    description: "Gdy telefon i Excel przestają wystarczać.",
    features: ["Rezerwacje online zamiast telefonów", "Automatyczne powiadomienia", "Prosty system w przeglądarce zamiast Excela", "Wycena po 15-minutowej rozmowie", "Stały termin w umowie"],
  },
  {
    id: "pakiet-opieka", key: "opieka", name: "Opieka", price: "od 79 zł", note: "/mies.",
    description: "Ty prowadzisz firmę, ja dbam o stronę.",
    features: ["Drobne zmiany treści", "Aktualizacje strony", "Kopie zapasowe", `Reakcja ${SITE.reply}`],
  },
];

export const included = [
  { title: "Domena i dostępy na Ciebie", text: "Domena i hasła są Twoje od pierwszego dnia. Nie stracisz strony." },
  { title: "Stały termin w umowie", text: "Datę oddania ustalamy na początku i wpisuję ją do umowy." },
  { title: "Zaliczka tylko 50%", text: "Połowa na start, reszta po odbiorze strony." },
  { title: "2 rundy poprawek", text: "Dwa razy zgłaszasz zmiany, a ja je wprowadzam. W cenie." },
  { title: "Strona na telefon", text: "Projektuję najpierw pod telefon, bo tam Twoi klienci Cię szukają." },
  { title: "Faktura", text: "Rozliczamy się fakturą przez Useme." },
];

export const showcase = [
  {
    title: "EventFlow",
    problem: "Agencje eventowe prowadzą budżety, faktury i harmonogramy w wielu plikach Excela.",
    built: "System, który wczytuje budżet z Excela, rozpoznaje faktury podwykonawców (OCR) i pokazuje harmonogram cash flow. Do tego oferty z rewizjami, dziennik produkcji i czat zespołu.",
    benefit: "Budżet, faktury i zadania są w jednym miejscu. Mniej przepisywania i szukania w plikach.",
    demo: "https://coffeecod3r.github.io/AgencjaEventowaWeb/",
  },
  {
    title: "Legal Office System",
    problem: "Kancelaria prowadzi sprawy, terminy i dokumenty w kilku różnych miejscach.",
    built: "System ze sprawami sądowymi, terminami, zadaniami, dokumentami, czatem i fakturami. Każda rola ma własne uprawnienia.",
    benefit: "Wszyscy widzą to samo, a każdy tylko to, co powinien. Terminy nie giną w mailach.",
    demo: "https://coffeecod3r.github.io/legal-office-system/",
  },
];

export const demoSites = [
  { name: "Barber", accent: "#c8773a", cta: "Umów wizytę", items: ["Strzyżenie", "Broda", "Combo"] },
  { name: "Salon beauty", accent: "#c76f8a", cta: "Zarezerwuj termin", items: ["Stylizacja", "Manicure", "Brwi i rzęsy"] },
  { name: "Restauracja z menu QR", accent: "#7bd88f", cta: "Zobacz menu", items: ["Przystawki", "Dania główne", "Desery"] },
  { name: "Warsztat", accent: "#5f9bd8", cta: "Zadzwoń", items: ["Przegląd", "Wymiana oleju", "Diagnostyka"] },
];

export const steps = [
  { title: "Rozmowa 15 min", text: "Mówisz, czym się zajmujesz i czego potrzebujesz. Ja pytam i podaję cenę." },
  { title: "Darmowy szkic w 48 h", text: "Dostajesz szkic swojej strony. Patrzysz i decydujesz, czy idziemy dalej." },
  { title: "Zaliczka i realizacja", text: "Wpłacasz 50%, ja buduję stronę w ustalonym terminie. 2 rundy poprawek w cenie." },
  { title: "Publikacja i opieka", text: "Strona idzie na Twoją domenę. Jeśli chcesz, zostaję z Opieką od 79 zł/mies." },
];

export const about = [
  `Mam ${SITE.age} lat, mieszkam w Opolu i programuję od ${new Date().getFullYear() - SITE.codingSince} lat.`,
  "Zdałem INF.03 i INF.04 i mam za sobą 2 praktyki zawodowe. Budowałem m.in. systemy dla kancelarii i agencji eventowej.",
  "Rozmawiasz bezpośrednio ze mną: od pierwszej rozmowy, przez szkic, aż po publikację.",
];

export const faq = [
  { q: "Mam Facebooka, po co mi strona?", a: "Facebook jest dobry do bieżących wiadomości, ale nie jest Twój. Strona jest na Twojej domenie, ładuje się szybko i pokazuje się w Google. Klient widzi ofertę, godziny i mapę bez logowania." },
  { q: "Ile to trwa?", a: "Darmowy szkic dostajesz w 48 h od rozmowy. Termin oddania gotowej strony ustalamy na początku i wpisuję go do umowy." },
  { q: "Co z domeną i hostingiem?", a: "Domena zawsze jest na Ciebie, tak samo dostępy. Strona działa na szybkim hostingu, a szczegóły ustalamy na rozmowie, zanim wpłacisz zaliczkę." },
  { q: "Co jeśli nie spodoba mi się projekt?", a: "Najpierw dostajesz darmowy szkic, więc nic nie ryzykujesz. Po starcie prac masz 2 rundy poprawek w cenie." },
  { q: "Jak płacę?", a: "Zaliczka to 50% na start, reszta po odbiorze strony. Rozliczamy się fakturą przez Useme." },
  { q: "Czy strona będzie w Google?", a: "Tak, robię stronę tak, żeby Google ją widziało: szybką, z opisem firmy i mapą strony. Nie obiecuję konkretnego miejsca w wynikach, bo zależy ono też od konkurencji." },
  { q: "A jak coś się zepsuje?", a: `Z pakietem Opieka (od 79 zł/mies.) naprawiam usterki i robię kopie zapasowe. Odpowiadam ${SITE.reply}.` },
  { q: "Czy robisz zmiany później?", a: "Tak. W Opiece drobne zmiany treści są w cenie. Większe rzeczy, np. nowa podstrona, wyceniam osobno, zawsze przed pracą." },
];
