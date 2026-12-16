import Link from "next/link";

export default function StigPage() {
  return (
    <main className="app">
      <p className="eyebrow">Ve vývoji</p>
      <h1>SHARKY TRAVEL INTELLIGENCE</h1>
      <p className="app-lead">
        Vyvíjíme nezávislý plánovač cest, který má pomoci srovnávat reálné možnosti dopravy, celkové náklady
        a itineráře. Zatím je dostupný pouze odkazový pomocník pro hledání letenek.
      </p>

      <section className="app-block">
        <h2>Co můžete vyzkoušet</h2>
        <p>
          <Link href="/letenky" className="link">
            Hledání letenek
          </Link>{" "}
          – připraví odkaz na Google Flights pro vaši trasu a termín.
        </p>
      </section>

      <section className="app-block">
        <h2>Zásady</h2>
        <p>Žádné smyšlené ceny ani umělé slevy.</p>
        <p>U ověřených cen uvedeme čas ověření.</p>
        <p>Letenky neprodáváme a nepřijímáme platby. Rezervace probíhají u poskytovatele.</p>
      </section>
    </main>
  );
}
