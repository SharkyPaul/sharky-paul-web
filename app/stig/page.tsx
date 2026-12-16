import Link from "next/link";

export default function StigPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <p className="text-sm uppercase tracking-wide text-sky-400">Ve vývoji (R&amp;D)</p>
      <h1 className="mt-2 text-3xl font-bold">SHARKY TRAVEL INTELLIGENCE</h1>
      <p className="mt-4 text-neutral-300">
        Plánovač cest, který hledá reálně dostupné varianty cesty, počítá skutečné celkové náklady a ukazuje,
        jak se nabídka liší od konkurence. Zatím je to ve fázi vývoje. Veřejné ceny ani úspory nezobrazujeme,
        dokud je neověříme aktuálními daty.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Co je hotové</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-neutral-300">
        <li>Konkurenční průzkum prvního kola.</li>
        <li>Předběžná obchodní koncepce a návrh modulární architektury.</li>
        <li>
          Jednoduché hledání letenek s odkazy na Google Flights:{" "}
          <Link href="/letenky" className="underline">otevřít /letenky</Link>.
        </li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Co připravujeme</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-neutral-300">
        <li>Ověřené cenové zdroje s povoleným použitím dat.</li>
        <li>Hledání flexibilních termínů a alternativních letišť.</li>
        <li>Výpočet celkového rozpočtu cesty.</li>
        <li>Kontrolu proveditelnosti přestupů a rizik.</li>
        <li>Denní itinerář a mapu.</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Zásady</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-neutral-300">
        <li>Žádné smyšlené ceny ani umělé slevy.</li>
        <li>Každý údaj má čas posledního ověření.</li>
        <li>Rezervace probíhají u poskytovatele. Neprodáváme letenky ani nepřijímáme platby.</li>
      </ul>
    </main>
  );
}
