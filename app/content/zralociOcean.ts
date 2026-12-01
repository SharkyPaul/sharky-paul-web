import type { StepContent } from "../components/StepArticle";

// Článek „Proč oceán potřebuje žraloky“ (CZ + EN, 1. 12. 2026).
// Fakta jen z otevřených zdrojů přečtených 1. 12. 2026: NOAA Office of National Marine Sanctuaries (2025 + podklady pro učitele),
// Pacoureau a kol., Nature 589 (2021), Dulvy a kol., Current Biology 31 (2021).
// Čísla nepřidávat bez ověření. Nepsat nic o ukládání uhlíku ani přenosu živin (zdroje to nepotvrdily).

const SOURCES_CS = [
  { name: "NOAA Office of National Marine Sanctuaries – How Sharks Keep the Ocean Healthy (2025)", url: "https://sanctuaries.noaa.gov/news/2025/how-sharks-keep-the-ocean-healthy.html" },
  { name: "NOAA Office of National Marine Sanctuaries – Sharks: background (podklady pro učitele)", url: "https://sanctuaries.noaa.gov/education/teachers/sharks/background.html" },
  { name: "Pacoureau a kol. (2021): Half a century of global decline in oceanic sharks and rays, Nature 589", url: "https://pubmed.ncbi.nlm.nih.gov/33505035/" },
  { name: "Dulvy a kol. (2021): Overfishing drives over one-third of all sharks and rays toward a global extinction crisis, Current Biology 31", url: "https://repository.library.noaa.gov/view/noaa/32063" },
];

export const oceanCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/proc-ocean-potrebuje-zraloky",
  altUrl: "/en/why-the-ocean-needs-sharks",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Žraloci · Ochrana oceánu",
  title: "Proč oceán potřebuje žraloky",
  lead: "Bez žraloků by moře bylo bezpečnější? Spíš naopak. Žraloci pomáhají držet v rovnováze korálové útesy i louky mořské trávy. A od roku 1970 jich v otevřeném oceánu ubylo o 71 %. Tady je proč na tom záleží i tobě, když jedeš šnorchlovat.",
  datePublished: "2026-12-01",
  steps: [
    {
      title: "Hlídači rovnováhy na vrcholu",
      text: "Většina žraloků jsou vrcholoví predátoři, sedí na špičce potravního řetězce. Podle NOAA pomáhají udržet ekosystém zdravý tím, že loví zvířata níž v řetězci. Žádný druh se tak nepřemnoží natolik, aby rozhodil celý systém.",
    },
    {
      title: "Berou slabé a nemocné",
      text: "Žraloci podle NOAA často loví slabé, nemocné nebo staré jedince. Je to přirozený výběr: v populaci zůstávají zdravější zvířata. Žralok tak funguje spíš jako zdravotní kontrola oceánu než jako stroj na zabíjení.",
    },
    {
      title: "Korálové útesy: když žraloci zmizí",
      text: "Kde žraloků ubylo, přemnožili se podle NOAA predátoři střední velikosti, třeba kanici. Celý řetězec pod nimi se posune a řasy pak můžou rychle zarůst korálový útes. Útes, na který jezdíš šnorchlovat, potřebuje žraloky víc, než se zdá.",
    },
    {
      title: "Mořská tráva a želvy",
      text: "Želvy a dugongové spásají mořskou trávu. Když jsou nablízku žraloci, podle NOAA se pasoucí se zvířata víc přesouvají a tráva má čas dorůst. Žralok tygří, žralok býčí a žralok bílý loví i karety obrovské (zelené mořské želvy). Strach z predátora tak chrání celou louku.",
    },
    {
      title: "Žraloci mizí: co říkají čísla",
      text: "Studie v časopise Nature (Pacoureau a kol., 2021) spočítala, že od roku 1970 klesla celková početnost oceánských žraloků a rejnoků o 71 %. Rybářský tlak na ně vzrostl 18krát. Tři čtvrtiny z 31 oceánských druhů jsou ohrožené vyhynutím. Podle studie v Current Biology (Dulvy a kol., 2021) je ohroženo 391 z 1 199 druhů žraloků, rejnoků a chimér (32,6 %) a hlavní hrozbou u všech je nadměrný rybolov.",
    },
  ],
  signsTitle: "Rychlé shrnutí",
  signs: [
    "Většina žraloků jsou vrcholoví predátoři a drží potravní řetězec v rovnováze (NOAA).",
    "Loví hlavně slabé, nemocné a staré jedince (NOAA).",
    "Bez žraloků se přemnoží střední predátoři a útes může zarůst řasami (NOAA).",
    "Kvůli žralokům se želvy víc přesouvají a mořská tráva stihne dorůst (NOAA).",
    "Oceánských žraloků a rejnoků ubylo od roku 1970 o 71 % (Nature, 2021).",
    "Ohroženo je 391 z 1 199 druhů, hlavní příčinou je nadměrný rybolov (Current Biology, 2021).",
  ],
  worksTitle: "Mýty",
  works: [
    "„Bez žraloků by bylo moře bezpečnější a plné ryb.“ Ne. Podle NOAA vede úbytek žraloků k přemnožení jiných predátorů a k zarůstání útesů řasami.",
    "„Žraloci jsou bezohlední zabijáci.“ Loví hlavně slabé, nemocné a staré jedince a tím udržují populace zdravé.",
    "„Žraloků je v oceánu pořád dost.“ Oceánských žraloků a rejnoků je od roku 1970 o 71 % méně.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Proč jsou žraloci důležití pro oceán?",
      a: "Jako vrcholoví predátoři drží populace ostatních zvířat v rovnováze, loví slabé a nemocné jedince a nepřímo chrání korálové útesy a mořskou trávu (NOAA).",
    },
    {
      q: "Kolik žraloků ubylo?",
      a: "Podle studie v Nature (2021) klesla početnost oceánských žraloků a rejnoků od roku 1970 o 71 %. Ohroženo vyhynutím je 391 z 1 199 druhů žraloků, rejnoků a chimér (Current Biology, 2021).",
    },
    {
      q: "Co žraloky ohrožuje nejvíc?",
      a: "Nadměrný rybolov. Podle studie Dulvyho a kol. (2021) se týká všech 391 ohrožených druhů a u 67,3 % z nich je jedinou hrozbou.",
    },
    {
      q: "Co můžu udělat já?",
      a: "Respect the Locals: na útesu nic nesahej a nekrm zvířata, vybírej potápěčská centra, která dodržují pravidla, a šiř fakta místo strachu. Z každého prodaného e-booku posílám 10 Kč na ochranu žraloků přes Be Sea.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Chování žraloků, krizové situace, vybavení a kontrolní seznam před ponorem v jednom PDF. Ulož si ji před cestou k moři.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "9 mýtů o žralocích, kterým lidé věří", url: "/myty-o-zralocich" },
    { label: "Jak žralok vnímá svět: 6 smyslů", url: "/jak-zralok-vnima-svet" },
    { label: "Grónský žralok: nejdéle žijící obratlovec", url: "/gronsky-zralok" },
    { label: "Dary na ochranu žraloků", url: "/dary" },
  ],
  shareText: "Bez žraloků by moře bylo bezpečnější? Spíš naopak. Proč oceán potřebuje žraloky 🦈",
  sourcesTitle: "Zdroje",
  sources: SOURCES_CS,
  disclaimer:
    "Obecná informace. Shrnutí ze zdrojů uvedených níže, k prosinci 2026. Konkrétní dopady se liší podle oblasti a druhu.",
};

const SOURCES_EN = [
  { name: "NOAA Office of National Marine Sanctuaries – How Sharks Keep the Ocean Healthy (2025)", url: "https://sanctuaries.noaa.gov/news/2025/how-sharks-keep-the-ocean-healthy.html" },
  { name: "NOAA Office of National Marine Sanctuaries – Sharks: background (teacher resources)", url: "https://sanctuaries.noaa.gov/education/teachers/sharks/background.html" },
  { name: "Pacoureau et al. (2021): Half a century of global decline in oceanic sharks and rays, Nature 589", url: "https://pubmed.ncbi.nlm.nih.gov/33505035/" },
  { name: "Dulvy et al. (2021): Overfishing drives over one-third of all sharks and rays toward a global extinction crisis, Current Biology 31", url: "https://repository.library.noaa.gov/view/noaa/32063" },
];

export const oceanEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/why-the-ocean-needs-sharks",
  altUrl: "/proc-ocean-potrebuje-zraloky",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Sharks · Ocean conservation",
  title: "Why the ocean needs sharks",
  lead: "Would the sea be safer without sharks? Quite the opposite. Sharks help keep coral reefs and seagrass meadows in balance. And since 1970, oceanic sharks and rays have declined by 71%. Here is why it matters to you every time you go snorkelling.",
  datePublished: "2026-12-01",
  steps: [
    {
      title: "Keepers of balance at the top",
      text: "Most sharks are apex predators at the top of the food chain. According to NOAA, they keep the ecosystem healthy by feeding on animals lower in the chain, so no single species grows large enough to throw the system out of balance.",
    },
    {
      title: "They take the weak and the sick",
      text: "NOAA notes that sharks tend to target weak, sick or ageing individuals. It is natural selection: healthier animals stay in the population. A shark works more like the ocean's health check than a killing machine.",
    },
    {
      title: "Coral reefs: when sharks disappear",
      text: "Where sharks have declined, NOAA says mid-level predators such as groupers have surged. The whole chain below them shifts, and algae can then quickly take over the coral reef. The reef you snorkel on needs sharks more than it seems.",
    },
    {
      title: "Seagrass and turtles",
      text: "Turtles and dugongs graze on seagrass. When sharks are nearby, NOAA says grazers move more often, giving the seagrass time to regrow. Tiger sharks, bull sharks and great white sharks are known to prey on green sea turtles. Fear of a predator protects the whole meadow.",
    },
    {
      title: "Sharks are disappearing: the numbers",
      text: "A study in Nature (Pacoureau et al., 2021) found that the global abundance of oceanic sharks and rays has declined by 71% since 1970, alongside an 18-fold increase in relative fishing pressure. Three-quarters of the 31 oceanic species are threatened with extinction. A study in Current Biology (Dulvy et al., 2021) found 391 of 1,199 species of sharks, rays and chimaeras (32.6%) threatened, with overfishing as the universal threat.",
    },
  ],
  signsTitle: "Quick summary",
  signs: [
    "Most sharks are apex predators that keep the food chain in balance (NOAA).",
    "They mostly take weak, sick and ageing animals (NOAA).",
    "Without sharks, mid-level predators surge and reefs can be overgrown by algae (NOAA).",
    "Sharks keep turtles moving, so seagrass has time to regrow (NOAA).",
    "Oceanic sharks and rays have declined by 71% since 1970 (Nature, 2021).",
    "391 of 1,199 species are threatened, mainly by overfishing (Current Biology, 2021).",
  ],
  worksTitle: "Myths",
  works: [
    "“Without sharks the sea would be safer and full of fish.” No. NOAA links shark declines to surges in other predators and to algae taking over reefs.",
    "“Sharks are ruthless killers.” They mostly take weak, sick and ageing animals, which keeps populations healthy.",
    "“There are still plenty of sharks.” Oceanic sharks and rays have declined by 71% since 1970.",
  ],
  faqTitle: "FAQ",
  faq: [
    {
      q: "Why are sharks important to the ocean?",
      a: "As apex predators they keep other populations in balance, take weak and sick animals, and indirectly protect coral reefs and seagrass (NOAA).",
    },
    {
      q: "How much have shark numbers fallen?",
      a: "According to a 2021 study in Nature, oceanic sharks and rays have declined by 71% since 1970. 391 of 1,199 species of sharks, rays and chimaeras are threatened with extinction (Current Biology, 2021).",
    },
    {
      q: "What is the biggest threat to sharks?",
      a: "Overfishing. According to Dulvy et al. (2021) it affects all 391 threatened species and is the only threat for 67.3% of them.",
    },
    {
      q: "What can I do?",
      a: "Respect the Locals: don't touch anything on the reef or feed the animals, choose dive centres that follow the rules, and share facts instead of fear.",
    },
  ],
  guideTitle: "Free shark safety guide",
  guideText: "Shark behaviour, emergencies, gear and a pre-dive checklist in one PDF (in Czech).",
  guideCta: "Download the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "9 shark myths people still believe", url: "/en/shark-myths" },
    { label: "How sharks sense the world: 6 senses", url: "/en/how-sharks-sense-the-world" },
    { label: "Greenland shark: the longest-living vertebrate", url: "/en/greenland-shark" },
  ],
  shareText: "Would the sea be safer without sharks? Quite the opposite. Why the ocean needs sharks 🦈",
  sourcesTitle: "Sources",
  sources: SOURCES_EN,
  disclaimer:
    "General information. Summary of the sources listed below, as of December 2026. Specific effects vary by region and species.",
};
