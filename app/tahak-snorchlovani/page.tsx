"use client";

import { useEffect } from "react";

const PDF = "/downloads/sharky-paul-tahak-snorchlovani.pdf";

// Mezikrok pro měření: návštěva = jedno stažení taháku (vánoční dárek).
export default function TahakSnorchlovani() {
  useEffect(() => {
    const t = setTimeout(() => window.location.replace(PDF), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="redirect">
      <span className="sig" style={{ width: 220 }} role="img" aria-label="Podpis Sharky Paul" />
      <h1>Tahák bezpečného šnorchlování se otevírá…</h1>
      <p>
        Pokud se nic nestane, klepni na tlačítko níže. V aplikaci TikTok nebo Instagram zvol přes tři tečky vpravo
        nahoře <strong>Otevřít v&nbsp;prohlížeči</strong>.
      </p>
      <a href={PDF} className="btn solid">
        Otevřít tahák (PDF)
      </a>
      <a href="/kniha" className="link">
        Celý e-book Dovolená u moře bez průšvihu
      </a>
    </main>
  );
}
