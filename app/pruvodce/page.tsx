const PDF = "/downloads/sharky-paul-pruvodce-na-dovolenou.pdf";

export default function Pruvodce() {
  return (
    <main className="redirect">
      <span className="sig" style={{ width: 220 }} role="img" aria-label="Podpis Sharky Paul" />
      <h1>Průvodce na dovolenou zdarma</h1>
      <p>Tři A4 stránky: čísla tísňového volání, první pomoc při bodnutí a zpětný proud. Stáhni si ho zdarma.</p>
      <a href={PDF} className="btn solid">
        Stáhnout průvodce (PDF)
      </a>
      <a href="/kniha" className="link">
        Celý e-book Dovolená u moře bez průšvihu
      </a>
    </main>
  );
}
