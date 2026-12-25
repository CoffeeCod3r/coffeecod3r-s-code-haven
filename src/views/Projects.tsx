import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

type Project = {
  emoji: string;
  title: string;
  tags: string[];
  problem: string;
  description: string;
  features?: string[];
  demo: string;
  /** brak = przycisk GitHub ukryty (np. prywatne repo) */
  github?: string;
  demoLabel?: string;
  /** karta na całą szerokość, bez odznaki */
  wide?: boolean;
  devlog?: string;
  /** wyróżniona karta (aktualnie rozwijany projekt): na całą szerokość, z odznaką */
  featured?: boolean;
  dimmed?: boolean;
};

const projects: Project[] = [
  {
    emoji: "🎁",
    title: "Prezentoskop",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Claude API (Haiku)", "Stripe (BLIK)", "Netlify"],
    problem: "Nie wiesz, co kupić? 6 pytań i masz 5 trafionych prezentów.",
    description:
      "Strona, która w minutę dobiera prezent do konkretnej osoby. Odpowiadasz na kilka pytań (dla kogo, budżet, zainteresowania, styl), opcjonalnie dodajesz zdjęcie, a dostajesz 5 prawdziwych produktów z polskich sklepów z ceną i linkiem. Zbudowałem ją sam po godzinach na sezon świąteczny 2026 – działa produkcyjnie na własnej domenie, z płatnościami i programami partnerskimi. Pierwsze dane (PostHog, 30 dni do 25.12.2026): 19 aktywnych użytkowników.",
    features: [
      "🧭 Quiz 6 pytań → profil obdarowanego i 5 propozycji w minutę",
      "📸 Opcjonalna analiza stylu ze zdjęcia – zdjęcie nigdy nie jest zapisywane",
      "🛒 Prawdziwe produkty z katalogu zasilanego feedami sieci afiliacyjnych (Awin, webePartners, Ceneo)",
      "🛡️ AI wybiera produkty tylko po ID z wcześniej dopasowanej listy – nie może wymyślić produktu",
      "⚡ Darmowe wyszukiwanie bez AI (własny algorytm dopasowania), AI tylko gdy dodasz zdjęcie lub opis",
      "💳 Premium „Szukaj w całym internecie” z płatnością BLIK/kartą i automatycznym zwrotem, gdy AI znajdzie mniej niż 5 produktów",
    ],
    demo: "https://prezentoskop.pl",
    demoLabel: "Live",
    github: "https://github.com/CoffeeCod3r/TrafioneShop",
    wide: true,
  },
  {
    emoji: "☕",
    title: "Bugaccino",
    tags: ["Phaser 4", "JavaScript", "Vite", "Supabase", "Remotion", "GitHub Pages", "Game Dev"],
    problem: "A browser game where TikTok viewers decide what gets added next.",
    description:
      "A 2D pixel-art survivor where a coffee mug defends the code from bugs. The game is built in public as a TikTok series: the most liked comment makes it into the game, and whoever came up with the idea gets their nickname in it. It runs on phones, tablets and computers, including TikTok's in-app browser.",
    features: [
      "🐛 Bugs, upgrades and bosses live in data files: a viewer's idea is often a single entry",
      "📱 Fully responsive: virtual joystick on touch, keyboard on desktop",
      "⚡ Object pooling and sprite atlases: smooth with 100+ enemies on a cheap phone",
      "🎬 Series videos generated from code with Remotion templates",
      "📊 Anonymous stats and an admin panel on Supabase",
      "🚀 Automatic GitHub Pages deploy on every push",
    ],
    demo: "https://coffeecod3r.github.io/Bugaccino_GAME/?src=portfolio",
    github: "https://github.com/CoffeeCod3r/Bugaccino_GAME",
    devlog: "https://www.tiktok.com/@coffeecod3r",
    featured: true,
  },
  {
    emoji: "🎬",
    title: "EventFlow",
    tags: ["React", "Node.js", "OCR", "Excel Import", "Tailwind"],
    problem: "Zarządzanie eventami i produkcją filmową? Excel to za mało.",
    description:
      "Kompleksowy system dla agencji eventowej i produkcji filmowej. Import budżetu z Excela, OCR faktur podwykonawców, harmonogram cash flow, moduł ofertowania z rewizjami, dziennik produkcji, protokoły odbioru i czat zespołowy.",
    features: [
      "📊 Import Excel",
      "🤖 OCR Faktur",
      "💰 Cash Flow",
      "📝 Dziennik produkcji",
      "💬 Czat zespołu",
      "✅ Zadania",
    ],
    demo: "https://coffeecod3r.github.io/AgencjaEventowaWeb/",
    github: "https://github.com/CoffeeCod3r/AgencjaEventowaWeb",
  },
  {
    emoji: "⚖️",
    title: "Legal Office System",
    tags: ["React", "TypeScript", "Tailwind", "Framer Motion", "System Zarządzania"],
    problem: "Kancelaria potrzebuje porządku, a nie 15 różnych Exceli.",
    description:
      "Nowoczesny system do zarządzania kancelarią prawną. Zarządzanie użytkownikami z macierzą uprawnień, sprawy sądowe, zadania, terminy, dokumenty, czat wewnętrzny oraz moduł finansowy (faktury, MT940).",
    features: [
      "👥 Zarządzanie użytkownikami",
      "📋 Macierz uprawnień ról",
      "⚖️ Sprawy i terminy sądowe",
      "📄 Przesyłanie i zatwierdzanie dokumentów",
      "💰 Faktury i finanse",
      "💬 Czat wewnętrzny",
    ],
    demo: "https://coffeecod3r.github.io/legal-office-system/",
    github: "https://github.com/CoffeeCod3r/legal-office-system",
  },
  {
    emoji: "📡",
    title: "Morse Hacker Academy",
    tags: ["React", "Web Audio API", "CSS Animations", "Gamification"],
    problem: "Nauka Morse'a i kodowania? Powinna wyglądać jak hacking, nie jak szkoła.",
    description:
      "Cyberpunkowa platforma do nauki alfabetu Morse'a i programowania. Interaktywna tabela znaków z dźwiękiem i sygnałem świetlnym, dwukierunkowy tłumacz, trening słuchu, quizy, hacker terminal z komendami, coding challenges z fake AI asystentem oraz system XP, poziomów i osiągnięć.",
    features: [
      "◉ Alfabet Morse'a + audio",
      "💡 Animowany sygnał świetlny",
      "🎧 Trening słuchu",
      "⟨/⟩ Coding Challenges",
      "💻 Hacker Terminal",
      "⚡ System XP & Achievements",
    ],
    demo: "https://coffeecod3r.github.io/morse-hacker-academy/",
    github: "https://github.com/CoffeeCod3r/morse-hacker-academy",
  },
  {
    emoji: "🤝",
    title: "FairSplit",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    problem: "Splitting shared expenses shouldn't require a spreadsheet.",
    description:
      "A simple bill-splitting app that calculates who owes whom and keeps shared costs fair and easy to settle.",
    demo: "https://coffeecod3r.github.io/FairSplit/",
    github: "https://github.com/CoffeeCod3r/FairSplit",
  },
  {
    emoji: "☕",
    title: "???",
    tags: ["cooking..."],
    problem: "The idea is good. The code is almost there.",
    description: "",
    demo: "",
    github: "",
    dimmed: true,
  },
];

const Projects = () => (
  <PageTransition>
    <section className="pt-28 pb-20 px-6 max-w-6xl mx-auto">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-mono text-terminal-green text-sm mb-3"
      >
        {">"} projects.json
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl lg:text-5xl text-foreground mb-3"
      >
        Things I actually built
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground mb-12"
      >
        Real problems. Real code. Real coffee consumed.
      </motion.p>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`bg-card border-l-4 border-primary rounded-lg p-7 lg:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_hsl(var(--primary)/0.15)]${project.wide ? " lg:col-span-2" : ""}${project.featured ? " lg:col-span-2 ring-2 ring-primary shadow-[0_8px_40px_hsl(var(--primary)/0.2)]" : ""}`}
          >
            {project.featured && (
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 font-mono text-xs font-semibold text-primary-foreground">
                <span aria-hidden="true">●</span> Latest project · currently building
              </p>
            )}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1 border border-primary/30 text-muted-foreground rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl" aria-hidden="true">{project.emoji}</span>
              <h2 className="text-2xl text-foreground">{project.title}</h2>
            </div>
            <p className="font-display italic text-primary text-lg mb-3">{project.problem}</p>
            {project.description && (
              <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
            )}

            {project.features && (
              <div className="mb-7">
                <p className="font-mono text-sm text-primary mb-3">⚡ key features:</p>
                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {!project.dimmed && project.demo && (
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md hover:scale-[1.03] transition-transform"
                >
                  🔗 {project.demoLabel ?? "Live Demo"}
                </a>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-muted-foreground border border-border px-4 py-2 rounded-md hover:scale-[1.03] transition-transform"
                  >
                    🐙 GitHub
                  </a>
                )}
                {project.devlog && (
                  <a
                    href={project.devlog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-muted-foreground border border-border px-4 py-2 rounded-md hover:scale-[1.03] transition-transform"
                  >
                    🎵 Devlog on TikTok
                  </a>
                )}
              </div>
            )}

            {project.dimmed && (
              <p className="font-mono text-sm text-muted-foreground">⏳ brewing...</p>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  </PageTransition>
);

export default Projects;
