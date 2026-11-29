import type { StepContent } from "../components/StepArticle";

// Prodejní stránka e-booku „Dovolená u moře bez průšvihu“ (V31, 70 stran).
// Obsah odpovídá ověřenému e-booku (Ověřovač, 28. 11. 2026). Cenu ani termíny sem nepsat bez Pavlova schválení.

// Odkaz na produkt na Payhipu. Dokud je prázdný, /kup ukáže „brzy v prodeji“.
export const PAYHIP_URL = "https://payhip.com/b/9lN1Q";

export const knihaCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/kniha",
  altUrl: "/en",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · E-book · 70 stran",
  title: "Dovolená u moře bez průšvihu",
  lead: "Víš, co dělat, když tě v Egyptě bodne odranec? Nebo když tě proud táhne od břehu? Do e-booku jsem dal všechno, co jsem se o moři naučil od roku 2010, od Brače po longimany v Rudém moři. Bez strašení, s ověřenými fakty a mými fotkami z vody.",
  heroImage: {
    src: "/images/ebook/obalka-v3.jpg",
    alt: "Obálka e-booku Dovolená u moře bez průšvihu – Sharky Paul",
    width: 800,
    height: 1280,
  },
  steps: [
    {
      title: "První pomoc u moře",
      text: "Silné krvácení a škrtidlo, bodnutí odrancem a perutýnem, homolice, chobotnice kroužkovaná, mořský had, medúzy, anafylaxe, tonutí a resuscitace. Krok za krokem, podle aktuálních doporučení.",
    },
    {
      title: "Žraloci bez hysterie",
      text: "Kteří žraloci žijí tam, kam jezdíš, jak se chovat, když nějakého potkáš, a proč je riziko mnohem menší, než si myslíš.",
    },
    {
      title: "Predátoři, které nikdo nečeká",
      text: "Malí a nenápadní tvorové, kteří jsou pro turistu často větší hrozba než žralok. Jak je poznat a jak se jim vyhnout.",
    },
    {
      title: "Bezpečné šnorchlování",
      text: "Vybavení, které opravdu potřebuješ, tlak a dýchání, proudy, panika, křeče a nouzové signály.",
    },
    {
      title: "Top destinace očima Sharky Paula",
      text: "Rudé moře, Maledivy, Azory, Jadran a Filipíny: kde šnorchlovat, co tam žije a na co se připravit.",
    },
    {
      title: "Respect the Locals",
      text: "Deset pravidel, jak se chovat na útesu, aby tam za deset let bylo co vidět i pro tvoje děti.",
    },
    {
      title: "Bonus: mořské legendy a legendy potápění",
      text: "Kraken, megalodon, Bermudský trojúhelník a lidé, kteří nás dostali pod hladinu, od Halleyho zvonu po Jamese Camerona.",
    },
  ],
  signsTitle: "Pro koho je",
  signs: [
    "Pro každého, kdo letí k moři, i když nikdy neměl masku na obličeji.",
    "Pro rodiče, kteří chtějí vědět, co dělat, když se něco stane.",
    "Pro šnorchlaře, kteří chtějí vidět víc a nic nezničit.",
    "Jako dárek pro toho, kdo letos letí do Egypta.",
  ],
  worksTitle: "Co ještě",
  works: [
    "10 Kč z každého prodaného e-booku posílám na ochranu žraloků přes Be Sea. Dary zveřejňuju na sharkypaul.com/dary.",
    "Fakta jsou ověřená podle doporučení ERC 2025, DAN, NOAA a dalších zdrojů. Seznam zdrojů je v knize.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    { q: "V jakém formátu kniha je?", a: "PDF, 70 stran, česky. Stáhneš ji hned po zaplacení a otevřeš v mobilu, tabletu i počítači." },
    { q: "Hodí se jako dárek?", a: "Ano. Kup ji a pošli PDF tomu, kdo jede k moři. Dárek, který se na dovolené opravdu hodí." },
    { q: "Nahradí kurz první pomoci?", a: "Ne. Je to obecná informace. Kurz první pomoci ti doporučuju udělat i tak." },
    { q: "Chci nejdřív ochutnávku.", a: "Stáhni si zdarma tahák první pomoci u moře, je to ukázka přímo z knihy." },
  ],
  guideTitle: "Chci e-book",
  guideText: "PDF, 70 stran, ke stažení hned po zaplacení. 10 Kč z každého kusu jde na ochranu žraloků.",
  guideCta: "Koupit e-book",
  guideUrl: "/kup",
  relatedTitle: "Zdarma",
  related: [
    { label: "Tahák první pomoci u moře (PDF zdarma)", url: "/tahak" },
    { label: "Šnorchlování v Egyptě: checklist", url: "/egypt" },
    { label: "Nebezpečná mořská zvířata v Egyptě", url: "/nebezpecna-morska-zvirata-egypt" },
  ],
  shareText: "Dovolená u moře bez průšvihu – e-book od Sharky Paula",
  sourcesTitle: "Zdroje v knize (výběr)",
  sources: [
    { name: "DAN – Divers Alert Network", url: "https://dan.org" },
    { name: "European Resuscitation Council – Guidelines 2025", url: "https://www.erc.edu" },
    { name: "NOAA Ocean Service", url: "https://oceanservice.noaa.gov" },
  ],
  disclaimer: "Obecná informace, nenahrazuje kurz první pomoci, výcvik ani pokyny místního průvodce. Při ohrožení života volej záchranku (Egypt 123, EU 112).",
  datePublished: "2026-11-29",
};
