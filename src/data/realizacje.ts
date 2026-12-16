import type { ImageMetadata } from "astro";
import efDesktop from "../assets/realizacje/eventflow-desktop.png";
import efMobile from "../assets/realizacje/eventflow-mobile.png";
import loDesktop from "../assets/realizacje/legal-desktop.png";
import loMobile from "../assets/realizacje/legal-mobile.png";

export interface CaseStudy {
  slug: string; title: string; kicker: string; lead: string;
  problem: string; built: string; features: { title: string; text: string }[]; benefits: string[];
  demo: string; desktop: ImageMetadata; mobile: ImageMetadata; alt: string; service: string;
  seoTitle: string; seoDescription: string;
}

// Oba projekty to projekty demonstracyjne. Bez liczb efektów i bez opinii klientów.
export const cases: CaseStudy[] = [
  {
    slug: "eventflow", title: "EventFlow", kicker: "system dla agencji eventowej",
    lead: "Budżety, faktury i harmonogram produkcji w jednym miejscu zamiast w kilku plikach Excela.",
    problem: "Agencje eventowe i producenci prowadzą budżet, faktury podwykonawców i zadania w wielu plikach. Dane trzeba przepisywać, a trudno szybko sprawdzić, ile już wydano i co czeka na akceptację.",
    built: "System w przeglądarce, który wczytuje budżet z Excela, rozpoznaje faktury podwykonawców i pokazuje je w jednym panelu razem z harmonogramem płatności.",
    features: [
      { title: "Import budżetu z Excela", text: "Wczytujesz istniejący plik. Nie zaczynasz od zera." },
      { title: "Faktury z rozpoznawaniem treści (OCR)", text: "Dane z faktury podwykonawcy uzupełniają się same, a Ty je tylko akceptujesz." },
      { title: "Harmonogram płatności (cash flow)", text: "Widzisz, kiedy i ile trzeba zapłacić." },
      { title: "Oferty z rewizjami", text: "Kolejne wersje oferty są zapisane, więc wiesz, co zmieniło się między nimi." },
      { title: "Dziennik produkcji i zadania", text: "Zespół ma jedną listę rzeczy do zrobienia." },
      { title: "Czat zespołu", text: "Rozmowy o projekcie są przy projekcie, a nie w kilku komunikatorach." },
    ],
    benefits: ["Budżet, faktury i zadania są w jednym miejscu.", "Mniej przepisywania danych między plikami.", "Szybciej sprawdzisz, co czeka na akceptację."],
    demo: "https://coffeecod3r.github.io/AgencjaEventowaWeb/", desktop: efDesktop, mobile: efMobile, service: "automatyzacje-dla-firm",
    alt: "Panel EventFlow: budżet projektu, faktury do akceptacji i zadania. Dane przykładowe.",
    seoTitle: "EventFlow: system dla agencji eventowej | Realizacje",
    seoDescription: "Projekt demonstracyjny: system, który zbiera budżet, faktury i zadania agencji eventowej w jednym miejscu. Zobacz, co zbudowałem i jak działa.",
  },
  {
    slug: "legal-office-system", title: "Legal Office System", kicker: "system dla kancelarii",
    lead: "Sprawy, terminy, dokumenty i faktury kancelarii w jednym systemie, z uprawnieniami dla każdej roli.",
    problem: "Kancelaria prowadzi sprawy, terminy rozpraw, dokumenty i faktury w kilku różnych miejscach. Łatwo przeoczyć termin albo nie wiedzieć, która wersja dokumentu jest aktualna.",
    built: "System w przeglądarce ze sprawami sądowymi, terminami, zadaniami, dokumentami, czatem i modułem finansowym. Każdy pracownik widzi tylko to, co dotyczy jego roli.",
    features: [
      { title: "Sprawy i klienci", text: "Każda sprawa ma swoje zadania, terminy i dokumenty." },
      { title: "Terminy sądowe", text: "Najbliższe rozprawy widać na pulpicie, więc nie giną w mailach." },
      { title: "Dokumenty z zatwierdzaniem", text: "Wiadomo, która wersja jest aktualna i kto ją zaakceptował." },
      { title: "Uprawnienia dla ról", text: "Partner, adwokat i aplikant widzą tylko to, co powinni." },
      { title: "Czat wewnętrzny", text: "Zespół rozmawia o sprawie w jednym miejscu." },
      { title: "Faktury i import wyciągów (MT940)", text: "Płatności można dopasować do faktur, zamiast przepisywać je ręcznie." },
    ],
    benefits: ["Wszyscy widzą ten sam, aktualny stan spraw.", "Terminy są na pulpicie, a nie w mailach.", "Każdy ma dostęp tylko do tego, co potrzebne."],
    demo: "https://coffeecod3r.github.io/legal-office-system/", desktop: loDesktop, mobile: loMobile, service: "systemy-dla-firm",
    alt: "Pulpit Legal Office System: aktywne sprawy, terminy sądowe i zespół. Dane przykładowe.",
    seoTitle: "Legal Office System: system dla kancelarii | Realizacje",
    seoDescription: "Projekt demonstracyjny: system dla kancelarii ze sprawami, terminami, dokumentami i fakturami. Zobacz, co zbudowałem i jak działa.",
  },
];
