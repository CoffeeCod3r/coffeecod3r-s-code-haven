// Prawdziwe opinie klientów. Lista pusta = sekcja jest ukryta.
// Opinia pojawi się dopiero, gdy: SITE.showTestimonials === true ORAZ wpis ma imię, firmę i link do opinii w Google.
// Przykład wpisu (odkomentuj i uzupełnij PRAWDZIWYMI danymi):
// { quote: "Treść opinii skopiowana z Google.", author: "Imię", company: "Nazwa firmy", googleUrl: "https://g.page/r/..." },
export type TestimonialItem = { quote: string; author: string; company: string; googleUrl: string };
export const testimonials: TestimonialItem[] = [];
