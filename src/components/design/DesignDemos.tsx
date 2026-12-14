import { useState } from "react";
import { Button, TypedHeading, Counter } from "../ui";

export function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      loading={loading}
      onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1800); }}
    >
      {loading ? "Wysyłanie…" : "Kliknij: stan ładowania"}
    </Button>
  );
}

export function TypingDemo() {
  const [n, setN] = useState(0);
  return (
    <div>
      <TypedHeading key={n} as="h2" text="Strona, która przyprowadza klientów." highlight="przyprowadza klientów" className="text-step-3" />
      <div className="mt-4"><Button variant="ghost" onClick={() => setN(n + 1)}>↻ Odtwórz ponownie</Button></div>
    </div>
  );
}

export function CounterDemo() {
  const [n, setN] = useState(0);
  return (
    <div key={n}>
      <div className="grid grid-cols-3 gap-4">
        {[{ to: 120, l: "przykład A" }, { to: 48, l: "przykład B" }, { to: 7, l: "przykład C" }].map((c) => (
          <div key={c.l} className="rounded-lg bg-card p-5 text-center">
            <Counter to={c.to} className="font-display text-step-4 text-primary" />
            <p className="mt-1 font-mono text-xs text-muted-foreground">{c.l}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Liczby są tylko przykładem animacji – nie dotyczą firmy.</p>
      <div className="mt-2"><Button variant="ghost" onClick={() => setN(n + 1)}>↻ Odtwórz ponownie</Button></div>
    </div>
  );
}
