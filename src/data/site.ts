// Jedno źródło prawdy dla danych, które muszą się zgadzać na całej stronie.
export const SITE = {
  name: "CoffeeCod3r",
  age: 20,
  codingSince: 2018, // pierwsza linijka kodu w wieku 12 lat – do potwierdzenia
  email: "coffee.cod3r.business@gmail.com",
  phone: "", // uzupełnij, gdy będzie – wtedy pojawi się w stopce i na /kontakt
  github: "https://github.com/coffeecod3r",
  linkedin: "https://linkedin.com/in/coffeecod3r",
  cupCursor: true, // kursor-filiżanka na desktopie – false wyłącza go całkowicie
  showTestimonials: false, // pokaż opinie dopiero, gdy będą prawdziwe (ze źródłem)
  // Formularz: bez endpointu otwiera wiadomość w programie pocztowym (mailto).
  // Po wybraniu hostingu wpisz tu adres, np. "https://formspree.io/f/xxxx" – formularz zacznie wysyłać POST (JSON).
  formEndpoint: "",
  // Baner „Nowy rok = nowy start” (strona główna). enabled: false ukrywa go; po dacie końca znika sam.
  promo: { enabled: true, title: "Nowy rok = nowy start", endDate: "2027-01-31", seats: 5 },
  reply: "do 24 h w dni robocze",
};

export const yearsCoding = new Date().getFullYear() - SITE.codingSince;
