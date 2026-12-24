import type { HomeContent } from "../../content/home";
import ShareButtons from "../ShareButtons";
import DepthGauge from "./DepthGauge";
import InAppNote from "./InAppNote";
import { EMAIL, NAV } from "./nav";
import Signature from "./Signature";
import SignatureLive from "./SignatureLive";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import VideoFacade from "./VideoFacade";

const SPOTIFY_ARTIST = "2GHTzhhq2NyBqjfnpyXTme";
// Kolekce je zatím skrytá, na jejím místě je e-book. Pro návrat přepni na true (a vrať odkazy v nav.ts).
const SHOW_COLLECTION = false;

// Úvodní stránka: jedna myšlenka na obrazovku. Pořadí: úvod → rozcestník → čísla → příběh → žraloci
// → expedice → hudba → spolupráce → kolekce. Bloky s třídou "reveal" se při posunu jemně objeví (jen CSS).
export default function HomePage({ c }: { c: HomeContent }) {
  const isCs = c.lang === "cs";
  return (
    <div lang={c.lang}>
      <SiteHeader lang={c.lang} />
      <DepthGauge label={NAV[c.lang].depth} lang={c.lang} title={NAV[c.lang].depthTitle} help={NAV[c.lang].gaugeHelp} />

      <main id="obsah">
        {/* 0 m – hladina */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              <span className="sr-only">{c.hero.srTitle}</span>
              Respect{" "}
              <span className="l2">the Locals</span>
            </h1>
            <SignatureLive className="hero-sig" label={isCs ? "Podpis Sharky Paul" : "Sharky Paul signature"} />
            <p className="hero-claim">{c.hero.claim}</p>
            <p className="hero-lead">{c.hero.lead}</p>
            <div className="hero-actions">
              <a href={c.hero.ctaGuideHref} className="btn solid">
                {c.hero.ctaGuide}
              </a>
              <a href={c.hero.ctaSecondHref} className="link">
                {c.hero.ctaSecond}
              </a>
              <a href="/letenky" className="btn">
                {isCs ? "Vyhledat letenky" : "Find flights (CZ)"}
              </a>
            </div>
          </div>
          {isCs ? (
            <a href="/kniha" className="hero-book" aria-label="Nový e-book Dovolená u moře bez průšvihu, 149 Kč">
              <img src="/images/ebook/obalka-v3.jpg" alt="" width={800} height={1280} />
              <span className="hero-book-txt">
                <span className="hero-book-kicker">Nový e-book · 149 Kč</span>
                <span className="hero-book-title">Dovolená u moře bez průšvihu</span>
                <span className="hero-book-cta">Koupit e-book →</span>
              </span>
            </a>
          ) : (
            <a href="/en/book" className="hero-book" aria-label="New e-book: Sea Holiday Survival Guide">
              <img src="/images/ebook/cover-en.jpg" alt="" width={800} height={1280} />
              <span className="hero-book-txt">
                <span className="hero-book-kicker">New e-book · PDF</span>
                <span className="hero-book-title">Sea Holiday Survival Guide</span>
                <span className="hero-book-cta">Get the e-book →</span>
              </span>
            </a>
          )}
          {/* Úvod: celoplošná smyčka s vlastním záběrem; při posunu se obraz přibližuje a tmavne jako při ponoru (jen CSS) */}
          <div className="hero-media hero-video" aria-hidden="true">
            <picture>
              <source type="image/webp" srcSet="/video/hero-zralok-poster.webp" />
              <img className="hero-video-poster" src="/video/hero-zralok-poster.jpg" alt="" width={1600} height={900} fetchPriority="high" />
            </picture>
            <video className="hero-video-el" autoPlay muted loop playsInline preload="metadata" poster="/video/hero-zralok-poster.jpg">
              <source src="/video/hero-zralok-720.mp4" type="video/mp4" media="(max-width: 900px)" />
              <source src="/video/hero-zralok-1600.webm" type="video/webm" />
              <source src="/video/hero-zralok-1600.mp4" type="video/mp4" />
            </video>
            <span className="hero-video-grain" />
          </div>
          <p className="hero-video-cap">{isCs ? "Hejno žraloků · skutečný záběr, žádná AI · Pexels" : "School of sharks · real footage, no AI · Pexels"}</p>
          <a href="#obsah-dal" className="hero-cue">
            <span>{isCs ? "Ponoř se" : "Dive in"}</span>
            <i aria-hidden="true" />
          </a>
        </section>

        {/* rozcestník */}
        <nav className="paths" id="obsah-dal" aria-label={c.paths.title}>
          <ul className="paths-list">
            {c.paths.items.map((p) => (
              <li key={p.href} className="reveal">
                <a href={p.href} className="path">
                  <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" style={{ objectPosition: p.pos }} />
                  <span className="path-copy">
                    <span className="kicker">{p.kicker}</span>
                    <span className="path-t">{p.title}</span>
                    <span className="path-go">{c.paths.go}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* čísla */}
        <section className="stats" aria-label={c.stats.title}>
          <ul className="stats-list">
            {c.stats.items.map((s) => (
              <li key={s.t} className="reveal">
                <b>{s.n}</b>
                <span>{s.t}</span>
              </li>
            ))}
          </ul>
          <p className="stats-note">{c.stats.note}</p>
        </section>

        {/* příběh */}
        <section className="sec" id="mission" aria-labelledby="story-title">
          <div className="wrap story">
            <figure className="story-fig reveal">
              <img src="/images/brand/boat.webp" alt={c.story.imgAlt} width={1000} height={1000} loading="lazy" />
              <figcaption className="chart">{c.story.caption}</figcaption>
            </figure>
            <div className="reveal">
              <p className="kicker">{c.kickers.story}</p>
              <h2 className="sec-title" id="story-title">
                {c.story.title}
              </h2>
              <p className="lede">{c.story.lede}</p>
              <div className="prose">
                {c.story.paras.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <ul className="creds">
                {c.story.creds.map((cr) => (
                  <li key={cr}>{cr}</li>
                ))}
              </ul>
              <div className="signoff">
                <Signature label={isCs ? "Podpis" : "Signature"} />
                <span>{c.story.signoff}</span>
              </div>
            </div>
          </div>
        </section>

        {/* žraloci */}
        <section className="sec" id="prirucka" aria-labelledby="sharks-title">
          <div className="wrap">
            <div className="sec-head reveal">
              <div>
                <p className="kicker">{c.kickers.sharks}</p>
                <h2 className="sec-title" id="sharks-title">
                  {c.sharks.title}
                </h2>
              </div>
              <p>{c.sharks.intro}</p>
            </div>
            <div className="guide reveal">
              <a href="/prirucka" className="guide-cover" aria-label={c.sharks.guideCta}>
                <img src="/images/brand/prirucka-prevence.webp" alt={c.sharks.guideAlt} width={600} height={848} loading="lazy" />
              </a>
              <div>
                <h3>{c.sharks.guideTitle}</h3>
                <p>{c.sharks.guideText}</p>
                <p className="guide-meta">{c.sharks.guideMeta}</p>
                <InAppNote text={c.sharks.inApp} />
                <div className="hero-cta">
                  <a href="/prirucka" className="btn solid">
                    {c.sharks.guideCta}
                  </a>
                </div>
                <ShareButtons url="https://www.sharkypaul.com/prirucka" text={c.sharks.shareText} lang={c.lang} />
              </div>
            </div>
            <ul className="reads">
              {c.sharks.reads.map((r) => (
                <li key={r.href} className="reveal">
                  <a href={r.href}>
                    <span className="reads-t">{r.title}</span>
                    <span className="reads-d">{r.text}</span>
                    <span className="reads-go">{r.go}</span>
                  </a>
                </li>
              ))}
            </ul>
            <figure className="video reveal">
              <VideoFacade id="TBKEMZPfgyw" title={c.sharks.videoTitle} playLabel={c.sharks.videoPlay} />
              <figcaption className="chart">{c.sharks.videoCaption}</figcaption>
            </figure>
          </div>
        </section>

        {/* expedice */}
        <section className="sec" id="expedice" aria-labelledby="exp-title">
          <div className="wrap">
            <div className="exp">
              <figure className="exp-fig reveal">
                <img src="/images/brand/turtles.webp" alt={c.exp.imgAlt} width={1074} height={670} loading="lazy" />
                <figcaption className="chart">{c.exp.caption}</figcaption>
              </figure>
              <div className="reveal">
                <p className="kicker">{c.kickers.exp}</p>
                <h2 className="sec-title" id="exp-title">
                  {c.exp.title}
                </h2>
                <div className="prose" style={{ marginTop: 28 }}>
                  {c.exp.paras.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="partner">
                  <p className="partner-label">{c.exp.partnerLabel}</p>
                  <a className="partner-logo" href="https://divezenretreats.com" target="_blank" rel="noopener noreferrer" aria-label={c.exp.partnerLogoAlt}>
                    <img src="/images/partners/divezen-retreats.webp" alt={c.exp.partnerLogoAlt} width={900} height={246} loading="lazy" />
                  </a>
                  <h3>{c.exp.partnerTitle}</h3>
                  <p>{c.exp.partnerText}</p>
                  <a className="link" href="https://divezenretreats.com" target="_blank" rel="noopener noreferrer">
                    {c.exp.partnerLink}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* hudba */}
        <section className="sec" id="music" aria-labelledby="music-title">
          <div className="wrap music">
            <div className="music-figs reveal">
              <img className="a" src="/images/brand/dj.webp" alt={c.music.imgAlt} width={896} height={894} loading="lazy" />
              <img className="b" src="/images/brand/dj-decks.webp" alt={c.music.imgAlt2} width={900} height={836} loading="lazy" />
            </div>
            <div className="reveal">
              <p className="kicker">{c.kickers.music}</p>
              <h2 className="sec-title" id="music-title">
                {c.music.title}
              </h2>
              <p className="lede" style={{ marginTop: 22 }}>
                {c.music.lede}
              </p>
              <div className="prose" style={{ marginTop: 28 }}>
                {c.music.paras.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <ol className="sets">
                {c.music.sets.map((s) => (
                  <li key={s.time}>
                    <b>{s.time}</b>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ol>
              <p className="lineup">
                {c.music.lineupLabel} <strong>{c.music.lineup}</strong>.
              </p>
              {c.music.videos.map((v) => (
              <figure className="music-video reveal" key={v.id}>
                <p className="kicker" style={{ marginBottom: 12 }}>
                  {v.kicker}
                </p>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <figcaption className="music-video-caption">{v.title}</figcaption>
              </figure>
              ))}
              <div className="spotify">
                <iframe
                  src={`https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST}?utm_source=generator&theme=0`}
                  height="352"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  title={isCs ? "Sharky Paul na Spotify" : "Sharky Paul on Spotify"}
                />
              </div>
              <div className="hero-cta">
                <a href={`https://open.spotify.com/artist/${SPOTIFY_ARTIST}`} target="_blank" rel="noopener noreferrer" className="btn">
                  {c.music.spotifyCta}
                </a>
                <a href={c.music.trackHref} target="_blank" rel="noopener noreferrer" className="btn">
                  {c.music.trackCta}
                </a>
                <a href={c.partners.bookingHref} className="link">
                  {c.music.bookingCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* spolupráce */}
        <section className="sec" id="partneri" aria-labelledby="partners-title">
          <div className="wrap partners">
            <figure className="partners-fig reveal">
              <img src="/images/media/portrait.jpg" alt={c.partners.imgAlt} width={1000} height={1000} loading="lazy" />
            </figure>
            <div className="reveal">
              <p className="kicker">{c.kickers.partners}</p>
              <h2 className="sec-title" id="partners-title">
                {c.partners.title}
              </h2>
              <p className="partners-text">{c.partners.text}</p>
              <ul className="offer">
                {c.partners.offer.map((o) => (
                  <li key={o.t}>
                    <b>{o.t}</b>
                    <span>{o.d}</span>
                  </li>
                ))}
              </ul>
              <div className="hero-cta">
                <a href={c.partners.mediaKitHref} className="btn solid">
                  {c.partners.kit}
                </a>
                <a href="/downloads/sharky-paul-media-kit.pdf" className="btn">
                  {c.partners.kitPdf}
                </a>
                <a href={c.partners.bookingHref} className="link">
                  {c.partners.booking}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* e-book (zatím místo kolekce, jen česky) */}
        {isCs && (
          <section className="sec" id="ebook" aria-labelledby="ebook-title">
            <div className="wrap">
              <div className="sec-head reveal">
                <div>
                  <p className="kicker">E-book</p>
                  <h2 className="sec-title" id="ebook-title">
                    Dovolená u moře bez průšvihu
                  </h2>
                </div>
                <p>
                  První pomoc u moře, žraloci bez hysterie, bezpečné šnorchlování a top destinace. PDF, 70 stran,
                  česky.
                </p>
              </div>

              <div className="products">
                <a href="/kniha" className="product-img reveal">
                  <img
                    src="/images/ebook/obalka-v3.jpg"
                    alt="Obálka e-booku Dovolená u moře bez průšvihu – Sharky Paul"
                    width={800}
                    height={1280}
                    loading="lazy"
                    style={{ aspectRatio: "800 / 1280" }}
                  />
                </a>

                <article className="product reveal">
                  <span className="drop-state">149 Kč · PDF ke stažení hned po zaplacení</span>
                  <h3>Co v knize najdeš</h3>
                  <p>
                    Silné krvácení a škrtidlo, bodnutí odrancem a perutýnem, medúzy, tonutí a resuscitace. Kteří
                    žraloci žijí tam, kam jezdíš, a jak se chovat, když nějakého potkáš. Vybavení, proudy, panika
                    a nouzové signály. Rudé moře, Maledivy, Azory, Jadran a Filipíny.
                  </p>
                  <p>10 Kč z každého prodaného kusu posílám na ochranu žraloků.</p>
                  <a href="/kup" className="btn solid">
                    Koupit e-book
                  </a>
                  <p>
                    <a href="/kniha" className="link">
                      Víc o knize
                    </a>
                    {" · "}
                    <a href="/tahak" className="link">
                      Tahák první pomoci zdarma
                    </a>
                  </p>
                </article>
              </div>
            </div>
          </section>
        )}

        {!isCs && (
          <section className="sec" id="ebook" aria-labelledby="ebook-title">
            <div className="wrap">
              <div className="sec-head reveal">
                <div>
                  <p className="kicker">E-book</p>
                  <h2 className="sec-title" id="ebook-title">
                    Sea Holiday Survival Guide
                  </h2>
                </div>
                <p>
                  First aid by the sea, sharks without the hype, safe snorkelling and top destinations. PDF, 72 pages,
                  in English.
                </p>
              </div>

              <div className="products">
                <a href="/en/book" className="product-img reveal">
                  <img
                    src="/images/ebook/cover-en.jpg"
                    alt="Sea Holiday Survival Guide – e-book cover, Sharky Paul"
                    width={800}
                    height={1280}
                    loading="lazy"
                    style={{ aspectRatio: "800 / 1280" }}
                  />
                </a>

                <article className="product reveal">
                  <span className="drop-state">PDF download right after payment</span>
                  <h3>What's inside</h3>
                  <p>
                    Severe bleeding and tourniquets, stonefish and lionfish stings, jellyfish, drowning and CPR. Which
                    sharks live where you travel and what to do if you meet one. Gear, currents, panic and emergency
                    signals. The Red Sea, the Maldives, the Azores, the Adriatic and the Philippines.
                  </p>
                  <a href="/en/buy" className="btn solid">
                    Buy the e-book
                  </a>
                  <p>
                    <a href="/en/book" className="link">
                      More about the book
                    </a>
                  </p>
                </article>
              </div>
            </div>
          </section>
        )}

        {/* kolekce – zatím skrytá (SHOW_COLLECTION) */}
        {SHOW_COLLECTION && (
        <section className="sec" id="kolekce" aria-labelledby="coll-title">
          <div className="wrap">
            <div className="sec-head reveal">
              <div>
                <p className="kicker">{c.kickers.coll}</p>
                <h2 className="sec-title" id="coll-title">
                  {c.coll.title}
                </h2>
              </div>
              <p>{c.coll.intro}</p>
            </div>

            <div className="products">
              <article className="product reveal">
                <a href="/images/ocean-gear-rashguard.jpg" target="_blank" rel="noopener" className="product-img">
                  <img src="/images/ocean-gear-rashguard.jpg" alt={c.coll.gear.alt1} width={1000} height={1094} loading="lazy" />
                </a>
                <span className="drop-state">{c.coll.gear.state}</span>
                <h3>{c.coll.gear.title}</h3>
                <p>{c.coll.gear.text}</p>
                <a href="/images/ocean-gear-collection.jpg" target="_blank" rel="noopener" className="link">
                  {isCs ? "Celá kolekce" : "The full collection"}
                </a>
              </article>

              <article className="product reveal" id="shop">
                <a href="/images/sharky-paul-bomber.jpg" target="_blank" rel="noopener" className="product-img">
                  <img src="/images/sharky-paul-bomber.jpg" alt={c.coll.bomber.alt} width={1000} height={1094} loading="lazy" />
                </a>
                <span className="drop-state">{c.coll.bomber.state}</span>
                <h3>{c.coll.bomber.title}</h3>
                <p>{c.coll.bomber.text}</p>
                <a href={`mailto:${EMAIL}?subject=Luxury%20Bomber`} className="btn solid">
                  {c.coll.bomber.cta}
                </a>
              </article>
            </div>

            <details className="cargo reveal">
              <summary>
                <span className="cargo-h">{c.coll.cargoTitle}</span>
                <span className="cargo-sub">{c.coll.cargoText}</span>
              </summary>
              <ul className="cargo-list">
                {c.coll.cargo.map((it) => (
                  <li key={it.name}>
                    <span className="cargo-name">{it.name}</span>
                    <span className="cargo-desc">{it.desc}</span>
                    <span className="cargo-state">{it.state}</span>
                  </li>
                ))}
              </ul>
              <a className="link" href={`mailto:${EMAIL}?subject=${encodeURIComponent(c.coll.cargoTitle)}`}>
                {c.coll.cargoCta}
              </a>
            </details>
          </div>
        </section>
        )}
      </main>

      <SiteFooter lang={c.lang} />
      {/* profilová stránka: hlavní téma je osoba Sharky Paul (pomáhá Googlu propojit web s profily) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: isCs ? "https://www.sharkypaul.com/" : "https://www.sharkypaul.com/en",
            inLanguage: isCs ? "cs-CZ" : "en",
            mainEntity: { "@id": "https://www.sharkypaul.com/#person" },
            isPartOf: { "@id": "https://www.sharkypaul.com/#website" },
          }),
        }}
      />
    </div>
  );
}
