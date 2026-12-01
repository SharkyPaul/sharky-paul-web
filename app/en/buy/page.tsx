"use client";

import { useEffect } from "react";
import { PAYHIP_URL_EN as PAYHIP_URL } from "../../content/book-en";

// Click-through step: one visit = one click on 'buy'.
export default function Kup() {
  useEffect(() => {
    if (!PAYHIP_URL) return;
    const t = setTimeout(() => window.location.replace(PAYHIP_URL), 700);
    return () => clearTimeout(t);
  }, []);

  if (!PAYHIP_URL) {
    return (
      <main className="redirect">
        <span className="sig" style={{ width: 220 }} role="img" aria-label="Sharky Paul signature" />
        <h1>The English e-book is coming very soon</h1>
        <p>In the meantime, read what to do if you see a shark.</p>
        <a href="/en/what-to-do-if-you-see-a-shark" className="btn solid">
          Free article
        </a>
        <a href="/en/book" className="link">
          Back to the e-book
        </a>
      </main>
    );
  }

  return (
    <main className="redirect">
      <span className="sig" style={{ width: 220 }} role="img" aria-label="Sharky Paul signature" />
      <h1>Opening checkout…</h1>
      <p>
        If nothing happens, tap the button below. In the TikTok or Instagram app, use the three dots in the top right and choose <strong>Open in browser</strong>.
      </p>
      <a href={PAYHIP_URL} className="btn solid">
        Buy the e-book
      </a>
      <a href="/en/book" className="link">
        Back to the e-book
      </a>
    </main>
  );
}
