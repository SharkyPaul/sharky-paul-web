"use client";

import { useEffect } from "react";
import { PAYHIP_URL } from "../content/kniha";

// Mezikrok pro měření: návštěva = jedno kliknutí na nákup e-booku.
export default function Kup() {
  useEffect(() => {
    if (!PAYHIP_URL) return;
    const t = setTimeout(() => window.location.replace(PAYHIP_URL), 700);
    return () => clearTimeout(t);
  }, []);

  if (!PAYHIP_URL) {
    return (
      <main className="redirect">
        <span className="sig" style={{ width: 220 }} role="img" aria-label="Podpis Sharky Paul" />
        <h1>E-book bude v prodeji už brzy</h1>
        <p>Mezitím si stáhni zdarma tahák první pomoci u moře.</p>
        <a href="/tahak" className="btn solid">
          Tahák zdarma (PDF)
        </a>
        <a href="/kniha" className="link">
          Zpět na e-book
        </a>
      </main>
    );
  }

  return (
    <main className="redirect">
      <span className="sig" style={{ width: 220 }} role="img" aria-label="Podpis Sharky Paul" />
      <h1>Otevírám nákup e-booku…</h1>
      <p>
        Pokud se nic nestane, klepni na tlačítko níže. V aplikaci TikTok nebo Instagram zvol přes tři tečky vpravo
        nahoře <strong>Otevřít v&nbsp;prohlížeči</strong>.
      </p>
      <a href={PAYHIP_URL} className="btn solid">
        Koupit e-book
      </a>
      <a href="/kniha" className="link">
        Zpět na e-book
      </a>
    </main>
  );
}
