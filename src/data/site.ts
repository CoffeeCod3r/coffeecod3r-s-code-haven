// Jedno źródło prawdy dla danych, które muszą się zgadzać na całej stronie.
export const SITE = {
  name: "CoffeeCod3r",
  age: 20,
  codingSince: 2018, // pierwsza linijka kodu w wieku 12 lat – do potwierdzenia
  email: "coffee.cod3r.business@gmail.com",
  phone: "", // uzupełnij, gdy będzie – wtedy pojawi się w stopce i na /kontakt
  github: "https://github.com/coffeecod3r",
  linkedin: "https://linkedin.com/in/coffeecod3r",
  reply: "do 24 h w dni robocze",
};

export const yearsCoding = new Date().getFullYear() - SITE.codingSince;
