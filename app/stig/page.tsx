import Link from "next/link";
import prices from "@/content/stig-prices.json";
import hotels from "@/content/stig-hotels.json";
import s from "./stig.module.css";

type Offer = {
  price: number;
  currency: string;
  depart: string;
  back: string | null;
  airlines: string[];
  stopsOut: number;
  stopsBack: number;
  routeOut: string[];
  routeBack: string[];
  hours: number;
  checkedBag: number;
  cabinBag: number;
  bookingUrl: string;
};
type Route = { from: string; to: string; nights: string; offers: Offer[] };

const ORIGIN_NAMES: Record<string, string> = { PRG: "Praha", BRQ: "Brno", VIE: "Vídeň" };
const DESTINATIONS: { code: string; name: string; note: string }[] = [
  { code: "RMF", name: "Marsa Alam, Egypt", note: "Potápěčské letovisko na jihu egyptského pobřeží Rudého moře." },
  { code: "HRG", name: "Hurghada, Egypt", note: "Egyptské letovisko u Rudého moře." },
  { code: "SID", name: "Sal, Kapverdy", note: "Ostrov Sal na Kapverdách, u kterého je zátoka Shark Bay. Přímý let z Česka jsme nenašli." },
];

export const revalidate = 3600;

function hoursSince(d: Date) {
  return Math.floor((Date.now() - d.getTime()) / 3600000);
}

const czk = new Intl.NumberFormat("cs-CZ");
const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("cs-CZ", { day: "numeric", month: "numeric", timeZone: "UTC" });

function stopsText(n: number) {
  return n === 0 ? "přímý let" : n === 1 ? "1 přestup" : `${n} přestupy`;
}

export default function StigPage() {
  const routes = prices.routes as unknown as Record<string, Route>;
  const verified = new Date(prices.verifiedAt);
  const ageHours = hoursSince(verified);
  const stale = ageHours >= 48;
  const verifiedText = verified.toLocaleString("cs-CZ", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Prague" });

  return (
    <main className="app">
      <p className="eyebrow">Beta · ceny ověřeny {verifiedText}</p>
      <h1>SHARKY TRAVEL INTELLIGENCE</h1>
      <p className="app-lead">
        Nezávislý přehled skutečných cen letenek k moři. Ukazujeme jen nabídky, které jsme ověřili, s časem ověření a
        s tím, co v ceně opravdu je. Bez smyšlených slev.
      </p>

      <p className={s.notice}>
        Ceny jsou orientační a platí v čase ověření. Při rezervaci se mohou změnit a konečná cena závisí na zavazadlech, poplatcích a podmínkách
        poskytovatele.
        {stale ? ` Data jsou stará ${Math.floor(ageHours / 24)} dní a nemusí odpovídat dnešním cenám.` : ""}
      </p>

      {DESTINATIONS.map((d) => {
        const list = Object.values(routes)
          .filter((r) => r.to === d.code && r.offers.length)
          .sort((a, b) => a.offers[0].price - b.offers[0].price);
        return (
          <section className="app-block" key={d.code}>
            <h2>{d.name}</h2>
            <p>{d.note}</p>
            {list.length === 0 ? (
              <p>Pro tuto destinaci zatím nemáme ověřené ceny.</p>
            ) : (
              <ul className={s.list}>
                {list.map((r) => {
                  const o = r.offers[0];
                  return (
                    <li key={r.from} className={s.card}>
                      <div className={s.head}>
                        <span className={s.from}>{ORIGIN_NAMES[r.from] ?? r.from}</span>
                        <span className={s.price}>od {czk.format(o.price)} Kč</span>
                      </div>
                      <p className={s.meta}>
                        Zpáteční, 1 osoba, {r.nights} nocí · odlet {day(o.depart)}
                        {o.back ? `, návrat ${day(o.back)}` : ""} · {o.airlines.join(", ")} · {stopsText(Math.max(o.stopsOut, o.stopsBack))}
                      </p>
                      <p className={s.meta}>
                        V ceně: {o.cabinBag > 0 ? "příruční zavazadlo" : "jen malá taška pod sedadlo"}
                        {o.checkedBag > 0 ? ", odbavené zavazadlo" : ", bez odbaveného zavazadla"}
                      </p>
                      <a className="link" href={o.bookingUrl} target="_blank" rel="noopener noreferrer nofollow">
                        Zobrazit a rezervovat u poskytovatele
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}

      {(() => {
        const f = (routes["PRG-RMF"]?.offers ?? [])[0];
        if (!f || f.depart !== hotels.checkin || f.back !== hotels.checkout) return null;
        const flights = f.price * hotels.adults;
        return (
          <section className="app-block">
            <h2>Balíček: Praha – Marsa Alam, 2 osoby</h2>
            <p>
              Letenka Praha–Marsa Alam ({day(f.depart)}–{day(f.back!)}, {f.airlines.join(", ")}, {stopsText(0)}) a hotel all inclusive na stejné
              termíny. Letenky jsou vypočtené jako dvojnásobek ceny za osobu, cena pro dvě osoby u poskytovatele se může lišit.
            </p>
            <ul className={s.list}>
              {hotels.hotels.map((h) => (
                <li key={h.name} className={s.card}>
                  <div className={s.head}>
                    <span className={s.from}>{h.name}</span>
                    <span className={s.price}>cca {czk.format(flights + h.price)} Kč</span>
                  </div>
                  <p className={s.meta}>
                    Letenky cca {czk.format(flights)} Kč + hotel {czk.format(h.price)} Kč (all inclusive, 7 nocí, 2 dospělí, včetně poplatků a daní)
                  </p>
                  <p className={s.meta}>
                    {h.stars}★ · {h.area} · hodnocení hostů {h.score.toFixed(1).replace(".", ",")} ({czk.format(h.reviews)} hodnocení)
                  </p>
                  <a className="link" href={h.url} target="_blank" rel="noopener noreferrer nofollow">
                    Zobrazit hotel na Booking.com
                  </a>
                </li>
              ))}
            </ul>
            <p>Doprava z letiště do hotelu v ceně není zahrnuta. Čas ověření hotelů: {new Date(hotels.verifiedAt).toLocaleString("cs-CZ", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Prague" })}.</p>
          </section>
        );
      })()}

      <section className="app-block">
        <h2>Jak to čteme</h2>
        <p>Ceny jsou za jednu osobu, zpáteční letenku, pobyt 7–8 nocí, odlety 15. 1. – 28. 2. 2027. Ceny se mění, platí cena u poskytovatele.</p>
        <p>
          Nezobrazujeme spojení z oddělených letenek (self-transfer). Jsou levnější, ale při zpoždění nemáte nárok na další
          let. Příklad: Praha–Sal vyšla s takovým spojením od 7 046 Kč, ale s jednou jistou letenkou nejlevněji za 11 664 Kč.
        </p>
        <p>Letenky neprodáváme a nepřijímáme platby. Rezervace probíhá u poskytovatele.</p>
      </section>

      <section className="app-block">
        <h2>Co chystáme</h2>
        <p>Další odletová města, ubytování a celkové náklady cesty, další destinace a hlídání cen. Jedeme po etapách a každou ověřujeme.</p>
        <p>
          Chcete vlastní trasu?{" "}
          <Link href="/letenky" className="link">
            Hledání letenek
          </Link>{" "}
          připraví odkaz na Google Flights.
        </p>
      </section>
    </main>
  );
}
