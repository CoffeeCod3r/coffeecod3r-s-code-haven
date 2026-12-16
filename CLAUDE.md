# coffeecod3r.dev – kontekst

Właściciel: Michał „CoffeeCod3r”, [20] lat, Opole. Technikum programistyczne, INF.03 i INF.04, 2 praktyki zawodowe.

Cel strony: zdobywać klientów z Opola i okolic na strony-wizytówki, menu QR, proste aplikacje i automatyzacje. Drugorzędnie: portfolio dla rekruterów (/portfolio, po angielsku).

Odbiorca: właściciel małej firmy (barber, salon beauty, gastronomia, warsztat, fachowiec, kancelaria), 25–55 lat, czyta na telefonie, nie zna się na technologii, boi się niedotrzymanych terminów, ukrytych kosztów i utraty domeny.

Język: polski, prosty, konkretny, na „Ty”. Bez żargonu (zamiast „SPA, SSR” → „szybka strona, którą widzi Google”).

Ton: pewny siebie, ciepły, z humorem „kawa + kod”, ale profesjonalny. Nigdy: „koduję dla pasji, nie dla pieniędzy”, „odpowiadam kiedyś”, „nie jestem agencją”.

Oferta: Start – profil Google + menu QR od 390 zł; Wizytówka od 800 zł; Firma (3–5 podstron) od 1500 zł; Systemy i automatyzacje – wycena; Opieka od 79 zł/mies. Zaliczka 50%, domena zawsze na klienta, stały termin, 2 rundy poprawek, faktura przez Useme.

Kontakt: [e-mail], [telefon], formularz. Odpowiedź do 24 h w dni robocze.

Styl wizualny: ciemne tło (espresso), akcent pomarańczowo-karmelowy, detale terminala, animacja 3D w hero. Zachować charakter obecnej strony.

Technologia: Astro + wyspy React + Tailwind + Motion (framer-motion) + View Transitions. Hosting: [Cloudflare Pages / Netlify / Vercel].

Zasady jakości: mobile-first; Lighthouse ≥ 95 we wszystkich kategoriach; LCP < 2 s na 4G; WCAG AA; każda animacja respektuje prefers-reduced-motion; brak ciasteczek śledzących bez zgody.

Zasady prawne: dema i scenki oznaczone „projekt demonstracyjny” / „scenka ilustracyjna”; zero wymyślonych opinii, liczb i logo klientów; formularz z obowiązkową zgodą na kontakt i przesłanie oferty; klauzula RODO i polityka prywatności.

Po każdym zadaniu: uruchom build, napraw błędy, wypisz krótko, co zmieniłeś i co mam sprawdzić.

## /dev — podstrona dla rekruterów (NIE RUSZAJ bez wyraźnej prośby)
- `src/pages/dev.astro` to portfolio Michała dla rekruterów IT (Junior Full-Stack Developer), celowo oddzielone od sprzedażowej strony głównej.
- Strona główna sprzedaje strony firmom z Opola (pakiety, menu QR, darmowy szkic). /dev pokazuje stack, projekty (prezentoskop.pl, SupportPilot, Legal Office System, EventFlow, Joinly), doświadczenie i kontakt rekrutacyjny.
- Na /dev NIE dodawaj sprzedażowego nagłówka/menu, CTA „Darmowy szkic”, cennika ani stopki sprzedażowej. Nagłówek /dev to tylko: imię, GitHub, LinkedIn, e-mail michal.stepczynski2006@gmail.com.
- Nie zmieniaj treści /dev przy pracach nad stroną sprzedażową i odwrotnie. Jedyny łącznik to dyskretny link „Dla rekruterów / For recruiters” w stopce strony głównej.
- CV Michała linkuje do coffeecod3r.dev/dev — adres /dev musi zostać stabilny.
