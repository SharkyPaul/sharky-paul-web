"use client";

import { useEffect } from "react";

// Mezikrok pro měření: návštěva = jedna poptávka spolupráce (otevře předvyplněný e-mail).
export default function InquiryRedirect({ href, title, text, cta, back, backHref }: {
  href: string;
  title: string;
  text: string;
  cta: string;
  back: string;
  backHref: string;
}) {
  useEffect(() => {
    const t = setTimeout(() => {
      window.location.href = href;
    }, 600);
    return () => clearTimeout(t);
  }, [href]);

  return (
    <main className="redirect">
      <span className="sig" style={{ width: 220 }} role="img" aria-label="Sharky Paul" />
      <h1>{title}</h1>
      <p>{text}</p>
      <a href={href} className="btn solid">
        {cta}
      </a>
      <a href={backHref} className="link">
        {back}
      </a>
    </main>
  );
}
