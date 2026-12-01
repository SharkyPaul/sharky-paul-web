import type { StepContent } from "../components/StepArticle";

// Článek „Jak žralok vnímá svět: 6 smyslů“ (CZ + EN, 30. 11. 2026).
// Fakta jen z otevřených zdrojů přečtených 30. 11. 2026: Hawaii DLNR (Shark senses), Australian Museum (Bodies & senses),
// Inside Science / AIP 2010 (studie T. Meredith, Florida Atlantic University, Journal of Experimental Biology 213/20),
// University of Queensland 2011 (Hart a kol., barevné vidění), ReefQuest Centre for Shark Research.
// Čísla nepřidávat bez ověření. Mýtus „kapka krve na kilometry“ nikdy netvrdit jako fakt.

const SOURCES_CS = [
  { name: "Hawaii DLNR – Shark senses (sluch, čich, zrak, elektrorecepce, chuť, hmat)", url: "https://dlnr.hawaii.gov/sharks/about-sharks/senses/" },
  { name: "Australian Museum – Sharks: bodies and senses", url: "https://australian.museum/publications/sharks/bodies-senses" },
  { name: "Inside Science (AIP) – Shark Smell Myth Found Fishy (2010, o studii T. Meredithové)", url: "https://www.aip.org/inside-science/shark-smell-myth-found-fishy" },
  { name: "University of Queensland – Sharks may be colour blind, study reveals (2011)", url: "https://news.uq.edu.au/2011-01-25-sharks-may-be-colour-blind-study-reveals" },
  { name: "ReefQuest Centre for Shark Research – How many senses does a shark have?", url: "https://www.elasmo-research.org/education/topics/s_senses.htm" },
];

export const smyslyCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/jak-zralok-vnima-svet",
  altUrl: "/en/how-sharks-sense-the-world",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Žraloci · Biologie",
  title: "Jak žralok vnímá svět: 6 smyslů",
  lead: "Ucítí žralok kapku krve na kilometry? Ne. Ale vnímá vodu způsobem, který my neumíme: cítí tlakové vlny i slabé elektrické pole živého těla. Tady je šest smyslů žraloka. Jen to, co je doložené.",
  datePublished: "2026-11-30",
  steps: [
    {
      title: "Sluch: zvuky z velké dálky",
      text: "Žraloci mají vnitřní ucho, i když ho zvenku nevidíš. Podle havajského úřadu DLNR slyší nejlépe zvuky v rozsahu zhruba 20 až 300 Hz a zvlášť je lákají nepravidelné zvuky kolem 40 Hz a níž. V některých testech je přilákal zvuk z víc než míle, tedy přes 1,6 km.",
    },
    {
      title: "Čich: dobrý, ale ne zázračný",
      text: "Čich je u žraloků silný a pomáhá jim najít potravu na velkou vzdálenost. Australian Museum píše, že rybí olej a zraněnou kořist dokážou zachytit až na několik kilometrů, podle DLNR v některých testech na několik set metrů. Záleží na proudu. Studie Tricie Meredithové z Florida Atlantic University z roku 2010 ale ukázala, že citlivost čichu je srovnatelná s běžnými rybami: v nejlepším případě zhruba jedna kapka látky v miliardě kapek vody. Kapka krve na kilometr je mýtus.",
    },
    {
      title: "Postranní čára: cítí pohyb ve vodě",
      text: "Po bocích těla od hlavy k ocasu vede kanálek s póry, postranní čára. Zachytí proudění vody a tlakové změny. Podle Australian Museum ucítí vibrace a změny tlaku zhruba do 100 metrů. Žralok tak pozná, že se něco hýbe, i když to nevidí.",
    },
    {
      title: "Zrak: tma ano, barvy spíš ne",
      text: "V sítnici mají tyčinky i čípky a mnoho druhů má za sítnicí odrazivou vrstvu (tapetum), která pomáhá vidět za šera a v noci. V některých testech viděli předměty v čisté vodě na zhruba 27 metrů (30 yardů). Výzkum University of Queensland z roku 2011 našel u zkoumaných druhů jen jeden typ čípku, takže podle běžného měřítka barvy nerozlišují. Důležitější je pro ně kontrast proti pozadí.",
    },
    {
      title: "Elektrorecepce: šestý smysl na poslední metr",
      text: "Na čenichu mají žraloci drobné póry, Lorenziniho ampule. Zachytí slabá elektrická pole, která vyzařují živí tvorové v okolí. Funguje to jen zblízka, podle DLNR v testech nejvýš na několik stop, tedy zhruba do metru. Podle Australian Museum jim to pomáhá najít kořist v blízkosti.",
    },
    {
      title: "Chuť a hmat: ochutnat, než sní",
      text: "Chuťové receptory mají žraloci na jazyku, v ústech a v hltanu. Hmatové receptory jsou v kůži. Kolik smyslů žralok vlastně má, se mezi zdroji liší podle toho, jak je kdo počítá. Šest skupin výše pokrývá všechny, které vědci popisují.",
    },
  ],
  signsTitle: "Rychlé shrnutí",
  signs: [
    "Sluch: nejlépe 20–300 Hz, v některých testech zvuk z víc než 1,6 km (DLNR).",
    "Čich: citlivý jako u běžných ryb, kapka krve na kilometry je mýtus (Meredith, Florida Atlantic University, 2010).",
    "Postranní čára: vibrace a tlak zhruba do 100 m (Australian Museum).",
    "Zrak: dobrý za šera, barvy zkoumané druhy pravděpodobně nerozlišují (UQ, 2011).",
    "Elektrorecepce: Lorenziniho ampule, jen zblízka, zhruba do metru (DLNR).",
    "Chuť a hmat: receptory v ústech a v kůži.",
  ],
  worksTitle: "Mýty o žraločích smyslech",
  works: [
    "„Žralok ucítí kapku krve na kilometry.“ Ne. Podle studie z roku 2010 je jeho citlivost srovnatelná s běžnými rybami, zhruba kapka krve v objemu zahradního bazénu.",
    "„Žralok jde po barvě plavek.“ Zkoumané druhy barvy pravděpodobně nerozlišují, víc rozhoduje kontrast. Že barva plavek prokazatelně zvyšuje riziko, není doloženo.",
    "„Žralok je skoro slepý.“ Mnoho druhů má tapetum, které pomáhá vidět za šera, a v některých testech viděli předměty na zhruba 27 metrů. Barvy ale spíš ne.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Kolik smyslů má žralok?",
      a: "Záleží, jak je počítáš. Obvykle se uvádí sluch, čich, zrak, chuť, hmat, postranní čára a elektrorecepce. V článku je spojujeme do šesti skupin.",
    },
    {
      q: "Jak daleko žralok ucítí krev?",
      a: "Pevné číslo neexistuje, záleží na proudu a množství. Studie z roku 2010 ukázala, že čich žraloků je citlivý zhruba jako u běžných ryb. Kapka krve na kilometry je mýtus.",
    },
    {
      q: "Vidí žraloci barvy?",
      a: "Výzkum University of Queensland (2011) našel u zkoumaných druhů jen jeden typ čípku, takže barvy pravděpodobně nerozlišují. Vnímají hlavně kontrast a pohyb.",
    },
    {
      q: "Co jsou Lorenziniho ampule?",
      a: "Drobné póry na čenichu žraloka, které zachytí slabá elektrická pole živých tvorů. Fungují jen na krátkou vzdálenost, zhruba do metru.",
    },
    {
      q: "Co z toho plyne pro šnorchlování v Egyptě?",
      a: "Žralok vnímá zvuk a pohyb ve vodě i na velkou vzdálenost. Ochranu nezaručí nic, takže se drž pokynů průvodce a pravidel z příručky zdarma. Co si zabalit, najdeš v checklistu na sharkypaul.com/egypt.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Chování žraloků, krizové situace, vybavení a kontrolní seznam před ponorem v jednom PDF. Ulož si ji před cestou k moři.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "9 mýtů o žralocích, kterým lidé věří", url: "/myty-o-zralocich" },
    { label: "Co dělat, když potkáš žraloka (krok za krokem)", url: "/co-delat-kdyz-potkas-zraloka" },
    { label: "Odpuzovače žraloků: co funguje a co ne", url: "/odpuzovace-zraloku" },
    { label: "Šnorchlování v Egyptě: checklist zdarma", url: "/egypt" },
    { label: "Proč oceán potřebuje žraloky", url: "/proc-ocean-potrebuje-zraloky" },
  ],
  shareText: "Ucítí žralok kapku krve na kilometry? Ne. Tady je 6 smyslů žraloka bez mýtů 🦈",
  sourcesTitle: "Zdroje",
  sources: SOURCES_CS,
  disclaimer:
    "Obecná informace, nenahrazuje výcvik. Shrnutí ze zdrojů uvedených níže, k listopadu 2026. Čísla pocházejí z jednotlivých testů a u různých druhů žraloků se můžou lišit.",
};

const SOURCES_EN = [
  { name: "Hawaii DLNR – Shark senses", url: "https://dlnr.hawaii.gov/sharks/about-sharks/senses/" },
  { name: "Australian Museum – Sharks: bodies and senses", url: "https://australian.museum/publications/sharks/bodies-senses" },
  { name: "Inside Science (AIP) – Shark Smell Myth Found Fishy (2010, on the study by T. Meredith)", url: "https://www.aip.org/inside-science/shark-smell-myth-found-fishy" },
  { name: "University of Queensland – Sharks may be colour blind, study reveals (2011)", url: "https://news.uq.edu.au/2011-01-25-sharks-may-be-colour-blind-study-reveals" },
  { name: "ReefQuest Centre for Shark Research – How many senses does a shark have?", url: "https://www.elasmo-research.org/education/topics/s_senses.htm" },
];

export const smyslyEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/how-sharks-sense-the-world",
  altUrl: "/jak-zralok-vnima-svet",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Sharks · Biology",
  title: "How Sharks Sense the World: 6 Senses",
  lead: "Can a shark smell a drop of blood a mile away? No. But it senses the water in ways we can't: it feels pressure waves and even the weak electric field of a living body. Here are a shark's six senses. Only what is documented.",
  datePublished: "2026-11-30",
  steps: [
    {
      title: "Hearing: sounds from far away",
      text: "Sharks have an inner ear, even though you can't see it from the outside. According to Hawaii's DLNR, they seem to hear best in the range of about 20 to 300 Hz and are especially attracted to irregular sounds at or below 40 Hz. In some tests sharks were attracted to sounds from over a mile away.",
    },
    {
      title: "Smell: good, but not magic",
      text: "Smell is strong in sharks and helps them find food over long distances. The Australian Museum says they can detect fish oil and injured prey up to several kilometres away; DLNR reports several hundred yards in some tests. Currents matter. But a 2010 study by Tricia Meredith of Florida Atlantic University found their sensitivity is comparable to a typical fish: at best about one drop of scent in a billion drops of water. A drop of blood a mile away is a myth.",
    },
    {
      title: "Lateral line: feeling movement in the water",
      text: "A canal with pores runs along the sides of the body from snout to tail: the lateral line. It picks up water flow and pressure changes. According to the Australian Museum it detects vibrations and pressure changes up to about 100 metres away, so a shark can tell something is moving even when it can't see it.",
    },
    {
      title: "Vision: great in the dark, poor at colour",
      text: "Shark retinas contain both rods and cones, and many species have a reflective layer behind the retina (the tapetum) that helps at twilight and at night. In some tests sharks saw objects 30 yards away in clear water. A 2011 University of Queensland study found only a single cone type in the species examined, which by conventional reckoning means no colour vision. Contrast against the background matters more.",
    },
    {
      title: "Electroreception: the sixth sense for the last metre",
      text: "Tiny pores on the snout, the ampullae of Lorenzini, pick up the weak electric fields given off by nearby living creatures. It works only at close range: according to DLNR, up to a few feet in tests. According to the Australian Museum, this helps them find prey close by.",
    },
    {
      title: "Taste and touch: testing before eating",
      text: "Sharks have taste receptors on the tongue, in the lining of the mouth and in the pharynx, and well-developed touch receptors in the skin. How many senses a shark has depends on how you count them; the six groups above cover all the ones scientists describe.",
    },
  ],
  signsTitle: "Quick summary",
  signs: [
    "Hearing: best at 20–300 Hz, attracted from over a mile away in some tests (DLNR).",
    "Smell: about as sensitive as a typical fish; a drop of blood a mile away is a myth (Meredith, Florida Atlantic University, 2010).",
    "Lateral line: vibrations and pressure up to about 100 m (Australian Museum).",
    "Vision: good in low light; the species studied probably can't tell colours apart (UQ, 2011).",
    "Electroreception: ampullae of Lorenzini, close range only, up to a few feet (DLNR).",
    "Taste and touch: receptors in the mouth and skin.",
  ],
  worksTitle: "Shark sense myths",
  works: [
    "'A shark can smell a drop of blood a mile away.' No. The 2010 study puts it closer to a drop of blood in a backyard swimming pool.",
    "'Sharks go for the colour of your swimsuit.' The species studied probably can't see colour; contrast matters more. That swimsuit colour measurably increases risk is not documented.",
    "'Sharks are nearly blind.' Many species have a tapetum that helps them see in low light, and in some tests they saw objects 30 yards away. Colour, probably not.",
  ],
  faqTitle: "Frequently asked questions",
  faq: [
    {
      q: "How many senses does a shark have?",
      a: "It depends on how you count. Usually listed are hearing, smell, vision, taste, touch, the lateral line and electroreception. This article groups them into six.",
    },
    {
      q: "How far can a shark smell blood?",
      a: "There is no fixed number; it depends on currents and amount. A 2010 study found shark smell is about as sensitive as a typical fish. A drop of blood a mile away is a myth.",
    },
    {
      q: "Can sharks see colour?",
      a: "A 2011 University of Queensland study found only one cone type in the species examined, so they probably can't tell colours apart. They rely mainly on contrast and movement.",
    },
    {
      q: "What are the ampullae of Lorenzini?",
      a: "Tiny pores on a shark's snout that detect the weak electric fields of living creatures. They work only at short range, up to a few feet.",
    },
  ],
  guideTitle: "Free shark safety guide",
  guideText: "Shark behaviour, emergencies, equipment and a pre-dive checklist in one PDF (in Czech). Save it before your trip to the sea.",
  guideCta: "Get the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "9 shark myths people still believe", url: "/en/shark-myths" },
    { label: "What to do if you see a shark – step by step", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "Shark repellents: what works and what doesn't", url: "/en/shark-repellents" },
    { label: "Dangerous marine animals on Egypt's beaches", url: "/en/dangerous-marine-animals-egypt" },
    { label: "Why the ocean needs sharks", url: "/en/why-the-ocean-needs-sharks" },
  ],
  shareText: "Can a shark smell a drop of blood a mile away? No. Here are a shark's 6 senses, without the myths 🦈",
  sourcesTitle: "Sources",
  sources: SOURCES_EN,
  disclaimer:
    "General information, not a substitute for training. Summary of the sources listed below, as of November 2026. Figures come from individual tests and may differ between shark species.",
};
