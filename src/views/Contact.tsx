import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Toaster, toast } from "sonner";
import PageTransition from "@/components/PageTransition";
import { SITE } from "@/data/site";

const contactLinks = [
  { icon: "✉", label: "E-mail", value: SITE.email, action: "copy" as const },
  ...(SITE.phone ? [{ icon: "☎", label: "Telefon", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` }] : []),
  { icon: "⌥", label: "GitHub", value: "github.com/coffeecod3r", href: SITE.github },
  { icon: "in", label: "LinkedIn", value: "/in/coffeecod3r", href: SITE.linkedin },
];

const Contact = () => {
  const [amberFlash, setAmberFlash] = useState(false);
  const [buffer, setBuffer] = useState("");
  const [subject, setSubject] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("temat") === "szkic") {
      setSubject("Darmowy szkic strony");
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, textarea")) return;
      const next = (buffer + e.key).slice(-6);
      setBuffer(next);
      if (next === "coffee") {
        setAmberFlash(true);
        toast("☕ Dobry gust. Test vibe check zaliczony.");
        setTimeout(() => setAmberFlash(false), 600);
        setBuffer("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [buffer]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast("Skopiowane! ☕");
  };

  // Brak backendu: formularz otwiera wiadomość w programie pocztowym.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Imię / firma: ${f.get("name")}`,
      `Kontakt zwrotny: ${f.get("reply")}`,
      "",
      `${f.get("message")}`,
      "",
      "Zgadzam się na kontakt i przesłanie oferty (RODO – patrz polityka prywatności).",
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(String(f.get("subject") || "Zapytanie ze strony"))}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full bg-card border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <PageTransition>
      <div className="transition-colors duration-500" style={{ backgroundColor: amberFlash ? "hsl(25, 52%, 15%)" : "transparent" }}>
        <Toaster theme="dark" />
        <section className="pt-28 pb-20 px-6 max-w-xl mx-auto min-h-screen">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl lg:text-5xl text-foreground text-center mb-3">
            Masz pomysł? Pogadajmy.
          </motion.h1>
          <p className="text-muted-foreground text-center mb-10">
            Opisz krótko, czego potrzebujesz. Odpowiadam {SITE.reply}.
          </p>

          <form onSubmit={onSubmit} className="space-y-4 mb-12">
            <div>
              <label htmlFor="name" className="block font-mono text-sm text-muted-foreground mb-1">Imię lub nazwa firmy</label>
              <input id="name" name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="reply" className="block font-mono text-sm text-muted-foreground mb-1">E-mail lub telefon</label>
              <input id="reply" name="reply" required autoComplete="email" className={field} />
            </div>
            <div>
              <label htmlFor="subject" className="block font-mono text-sm text-muted-foreground mb-1">Temat</label>
              <input id="subject" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="message" className="block font-mono text-sm text-muted-foreground mb-1">Wiadomość</label>
              <textarea id="message" name="message" required rows={5} className={field} />
            </div>
            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]" />
              <span>
                Zgadzam się na kontakt w sprawie mojego zapytania i przesłanie oferty. Administratorem danych jest Michał „CoffeeCod3r”; szczegóły w{" "}
                <a href="/polityka-prywatnosci" className="text-primary underline">polityce prywatności</a>.
              </span>
            </label>
            <button type="submit" className="w-full px-6 py-3 bg-primary text-primary-foreground font-mono text-sm rounded-md hover:scale-[1.02] transition-transform">
              Wyślij zapytanie
            </button>
          </form>

          <div className="space-y-4">
            {contactLinks.map((link) => {
              const inner = (
                <>
                  <span className="text-xl w-8 font-mono font-bold">{link.icon}</span>
                  <div>
                    <p className="font-mono text-sm text-muted-foreground">{link.label}</p>
                    <p className="font-mono text-foreground group-hover:text-primary transition-colors break-all">{link.value}</p>
                  </div>
                </>
              );
              const cls = "w-full text-left bg-card border-l-4 border-primary rounded-lg p-5 flex items-center gap-4 hover:bg-primary/10 transition-colors group";
              return "action" in link ? (
                <button key={link.label} onClick={() => handleCopy(link.value)} className={cls}>{inner}</button>
              ) : (
                <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>{inner}</a>
              );
            })}
          </div>

          <p className="text-muted-foreground text-center text-sm mt-8 font-mono">
            {SITE.age}-letni programista z Opola · INF.03 ✓ INF.04 ✓ · Odpowiedź {SITE.reply}
          </p>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;
