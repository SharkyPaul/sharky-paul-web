import SiteFooter from "./site/SiteFooter";
import SiteHeader from "./site/SiteHeader";

export type Offer = { title: string; text: string; get?: string; forWho?: string; how?: string };
export type BookingContent = {
  lang: "cs" | "en";
  url: string;
  altUrl: string;
  altLabel: string;
  homeUrl: string;
  homeLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  offers: Offer[];
  whyTitle: string;
  why: string[];
  contactTitle: string;
  contactText: string;
  email?: string;
  emailCta: string;
  inquiryCta: string;
  inquirySubject: string;
  inquiryBody: string;
  labels: { get: string; forWho: string; how: string };
  igCta: string;
  listenCta: string;
};

const IG = "https://www.instagram.com/sharkypaul.real";
const SPOTIFY = "https://open.spotify.com/artist/2GHTzhhq2NyBqjfnpyXTme";

export default function BookingPage({ c }: { c: BookingContent }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sharky Paul",
    url: "https://www.sharkypaul.com",
    jobTitle: ["DJ", "Diver", "Content creator"],
    sameAs: [IG, "https://www.facebook.com/profile.php?id=61598163351403", "https://www.tiktok.com/@sharkypaul.real", "https://www.youtube.com/@SharkyPaulOfficial", SPOTIFY],
    ...(c.email ? { email: `mailto:${c.email}` } : {}),
  };

  // Přes měřicí mezikrok (/poptavka, /en/inquiry), který otevře předvyplněný e-mail.
  const inquiryHref = c.email ? (c.lang === "cs" ? "/poptavka" : "/en/inquiry") : null;

  return (
    <div lang={c.lang}>
      <SiteHeader lang={c.lang} altHref={c.altUrl} />

      <main className="article" id="obsah">
        <div className="eyebrow-sm">{c.eyebrow}</div>
        <h1>{c.title}</h1>
        <p className="article-lead">{c.lead}</p>
        {inquiryHref && (
          <div className="hero-cta article-topcta">
            <a href={inquiryHref} className="btn solid">
              {c.inquiryCta}
            </a>
          </div>
        )}

        <ol className="myth-list">
          {c.offers.map((o, i) => (
            <li key={i} className="myth-item">
              <div className="myth-num">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h2 className="myth-q">{o.title}</h2>
                <p className="myth-a">{o.text}</p>
                {(o.get || o.forWho || o.how) && (
                  <dl className="offer-facts">
                    {o.get && (
                      <>
                        <dt>{c.labels.get}</dt>
                        <dd>{o.get}</dd>
                      </>
                    )}
                    {o.forWho && (
                      <>
                        <dt>{c.labels.forWho}</dt>
                        <dd>{o.forWho}</dd>
                      </>
                    )}
                    {o.how && (
                      <>
                        <dt>{c.labels.how}</dt>
                        <dd>{o.how}</dd>
                      </>
                    )}
                  </dl>
                )}
              </div>
            </li>
          ))}
        </ol>

        <section className="works">
          <h2>{c.whyTitle}</h2>
          <ul>
            {c.why.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </section>

        <section className="article-guide" id="kontakt">
          <h2>{c.contactTitle}</h2>
          <p>{c.contactText}</p>
          <div className="hero-cta">
            {c.email && (
              <a href={inquiryHref ?? `mailto:${c.email}`} className="btn solid">
                {c.inquiryCta}
              </a>
            )}
            <a href={IG} target="_blank" rel="noopener noreferrer" className={c.email ? "btn" : "btn solid"}>
              {c.igCta}
            </a>
            <a href={SPOTIFY} target="_blank" rel="noopener noreferrer" className="btn">
              {c.listenCta}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter lang={c.lang} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </div>
  );
}
