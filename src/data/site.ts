// Jedno źródło prawdy dla danych, które muszą się zgadzać na całej stronie.
export const SITE = {
  name: "CoffeeCod3r",
  age: 20,
  codingSince: 2018, // pierwsza linijka kodu w wieku 12 lat – do potwierdzenia
  email: "coffee.cod3r.business@gmail.com",
  phone: "", // uzupełnij, gdy będzie – wtedy pojawi się w stopce i na /kontakt
  github: "https://github.com/coffeecod3r",
  instagram: "", // pełny adres profilu, np. "https://www.instagram.com/nazwa" (trafia do danych schema.org i stopki)
  tiktok: "", // np. "https://www.tiktok.com/@nazwa"
  hours: "", // godziny kontaktu w formacie schema.org, np. "Mo-Fr 09:00-17:00" (puste = nie publikujemy)
  area: "Opole i okolice",
  linkedin: "https://www.linkedin.com/in/micha%C5%82-st%C4%99pczy%C5%84ski-72886a359/",
  cupCursor: true, // kursor-filiżanka na desktopie – false wyłącza go całkowicie
  showTestimonials: false, // pokaż opinie dopiero, gdy będą prawdziwe (ze źródłem)
  // Formularz: bez endpointu otwiera wiadomość w programie pocztowym (mailto).
  // Po wybraniu hostingu wpisz tu adres, np. "https://formspree.io/f/xxxx" – formularz zacznie wysyłać POST (JSON).
  formEndpoint: "", // lub zmienna PUBLIC_FORM_ENDPOINT (patrz .env.example); zmienna ma pierwszeństwo
  // Kontakt „klient dzwoni sam”: pola puste = przyciski się nie pokazują.
  whatsapp: "", // numer międzynarodowy bez plusa i spacji, np. "48123456789"
  messenger: "", // nazwa użytkownika strony na Facebooku (m.me/NAZWA)
  // Dane administratora do polityki prywatności (uzupełnij przed publikacją).
  legal: { owner: "[IMIĘ I NAZWISKO]", business: "[NAZWA DZIAŁALNOŚCI / JDG]", address: "[ADRES]", nip: "[NIP]" },
  // Baner „Nowy rok = nowy start” (strona główna). enabled: false ukrywa go; po dacie końca znika sam.
  promo: { enabled: true, title: "Nowy rok = nowy start", endDate: "2027-01-31", seats: 5 },
  reply: "do 24 h w dni robocze",
};

export const yearsCoding = new Date().getFullYear() - SITE.codingSince;
