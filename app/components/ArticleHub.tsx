import SiteFooter from "./site/SiteFooter";
import SiteHeader from "./site/SiteHeader";
import type { HubContent } from "../content/hub";

export default function ArticleHub({ c }: { c: HubContent }) {
  const list = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.title,
    url: c.url,
    inLanguage: c.lang,
    hasPart: c.groups.flatMap((g) =>
      g.items.map((i) => ({ "@type": "Article", headline: i.title, url: `https://www.sharkypaul.com${i.href}` })),
    ),
  };

  return (
    <div lang={c.lang}>
      <SiteHeader lang={c.lang} altHref={c.altUrl} />
      <main className="article hub" id="obsah">
        <div className="eyebrow-sm">{c.eyebrow}</div>
        <h1>{c.title}</h1>
        <p className="article-lead">{c.lead}</p>

        {c.groups.map((g) => (
          <section key={g.title} className="hub-group">
            <h2>{g.title}</h2>
            <ul className="hub-grid">
              {g.items.map((i) => (
                <li key={i.href}>
                  <a href={i.href} className="hub-card">
                    <span className="hub-card-title">{i.title}</span>
                    <span className="hub-card-desc">{i.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="hub-group">
          <h2>{c.toolsTitle}</h2>
          <ul className="hub-grid">
            {c.tools.map((i) => (
              <li key={i.href}>
                <a href={i.href} className="hub-card hub-card-tool">
                  <span className="hub-card-title">{i.title}</span>
                  <span className="hub-card-desc">{i.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter lang={c.lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
    </div>
  );
}
