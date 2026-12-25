import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Toaster, toast } from "sonner";
import PageTransition from "@/components/PageTransition";
import { SITE } from "@/data/site";
import { contactLinks as direct } from "@/lib/contact";
import ContactForm from "@/components/home/ContactForm";

const contactLinks = [
  { icon: "✉", label: "E-mail", value: SITE.email, action: "copy" as const },
  ...(SITE.phone ? [{ icon: "☎", label: "Zadzwoń", value: SITE.phone, href: direct.tel }] : []),
  ...(direct.whatsapp ? [{ icon: "✆", label: "WhatsApp", value: "Napisz na WhatsApp", href: direct.whatsapp }] : []),
  ...(direct.messenger ? [{ icon: "✉", label: "Messenger", value: "Napisz na Messengerze", href: direct.messenger }] : []),
  { icon: "⌥", label: "GitHub", value: "github.com/coffeecod3r", href: SITE.github },
  { icon: "in", label: "LinkedIn", value: "Michał Stępczyński", href: SITE.linkedin },
];

const Contact = () => {
  const [amberFlash, setAmberFlash] = useState(false);
  const [buffer, setBuffer] = useState("");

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

  return (
    <PageTransition>
      <div className="transition-colors duration-500" style={{ backgroundColor: amberFlash ? "hsl(25, 52%, 15%)" : "transparent" }}>
        <Toaster theme="dark" />
        <section className="pt-28 pb-20 px-6 max-w-xl mx-auto min-h-screen">
          <motion.h1 className="text-4xl lg:text-5xl text-foreground text-center mb-3">
            Masz pomysł? Pogadajmy.
          </motion.h1>
          <p className="text-muted-foreground text-center mb-10">
            Opisz krótko, czego potrzebujesz. Odpowiadam {SITE.reply}.
          </p>

          <div className="mb-12 rounded-xl border border-border bg-surface-2 p-6 shadow-warm-md"><ContactForm /></div>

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
