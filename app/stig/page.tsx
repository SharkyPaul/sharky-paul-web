import Link from "next/link";

export default function StigPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <p className="text-sm uppercase tracking-wide text-sky-400">Ve vývoji</p>
      <h1 className="mt-2 text-3xl font-bold">SHARKY TRAVEL INTELLIGENCE</h1>
      <p className="mt-4 text-neutral-300">
        Vyvíjíme nezávislý plánovač cest, který má pomoci srovnávat reálné možnosti dopravy, celkové náklady
        a itineráře. Zatím je dostupný pouze odkazový pomocník pro hledání letenek.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Co můžete vyzkoušet</h2>
      <p className="mt-3 text-neutral-300">
        <Link href="/letenky" className="underline">
          Hledání letenek
        </Link>{" "}
        – připraví odkaz na Google Flights pro vaši trasu a termín.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Zásady</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-neutral-300">
        <li>Žádné smyšlené ceny ani umělé slevy.</li>
        <li>U ověřených cen uvedeme čas ověření.</li>
        <li>Letenky neprodáváme a nepřijímáme platby. Rezervace probíhají u poskytovatele.</li>
      </ul>
    </main>
  );
}
