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
  reply: "do 24 h w dni robocze",
};

export const yearsCoding = new Date().getFullYear() - SITE.codingSince;
