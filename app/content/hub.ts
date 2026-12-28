// Rozcestník článků „Žraloci a oceán“ (CZ /zraloci, EN /en/sharks).
// Názvy a popisy odpovídají metadatům jednotlivých článků.

export type HubItem = { href: string; title: string; desc: string };
export type HubGroup = { title: string; items: HubItem[] };
export type HubContent = {
  lang: "cs" | "en";
  url: string;
  altUrl: string;
  eyebrow: string;
  title: string;
  lead: string;
  groups: HubGroup[];
  toolsTitle: string;
  tools: HubItem[];
};

export const hubCs: HubContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/zraloci",
  altUrl: "/en/sharks",
  eyebrow: "Sharky Paul · Žraloci a oceán",
  title: "Žraloci a oceán",
  lead: "Všechny články na jednom místě: jak se chovat u moře a pod hladinou, žraloci bez mýtů a skutečné příběhy z moře. Každý článek má odborné zdroje.",
  groups: [
  {
    title: "Bezpečně u moře",
    items: [
      { href: "/co-delat-kdyz-potkas-zraloka", title: "Co dělat, když potkáš žraloka: 7 kroků", desc: "Žralok při potápění nebo šnorchlování? Zachovej klid, sleduj ho a plynule opusť vodu. Krok za krokem podle Florida Museum a NSW SharkSmart: znaky vzrušení." },
      { href: "/respect-the-locals-etika-potapeni", title: "Respect the Locals: etika potápění a cestování v 10 pravidlech", desc: "Jak se chovat k žralokům, želvám a korálům i k lidem u moře: nesahat, nekrmit, nic neodnášet, krém bez chemie, bójka místo kotvy. Podle Green Fins a WWF." },
      { href: "/prvni-pomoc-kousnuti-zralokem", title: "Kousnutí žralokem: první pomoc v 8 krocích", desc: "Co dělat po kousnutí žralokem: volej 112 (Egypt 123), tlač na ránu, kdy a kam nasadit škrtidlo a proč k lékaři i s malou ránou. Podle DAN a nových pokynů 2025." },
      { href: "/nebezpecna-morska-zvirata-egypt", title: "Nebezpečná zvířata v Egyptě: první pomoc", desc: "Na co v Egyptě šlapeš: odranec, perutýn, rejnok, ježovky, ohnivý korál, homolice a muréna. Jak se jim vyhnout u pláže v Rudém moři a první pomoc podle DAN." },
      { href: "/snorchlovani-rude-more", title: "Šnorchlování v Rudém moři bezpečně: 9 pravidel", desc: "Jak bezpečně šnorchlovat v Egyptě a Rudém moři: parťák, proud, varovné signály, celoobličejová maska, lodě a útes. Pravidla podle DAN a NOAA." },
      { href: "/zraloci-v-rudem-mori", title: "Žraloci v Rudém moři: 8 druhů, které potkáš", desc: "Jací žraloci žijí v Rudém moři a kde je v Egyptě potkáš: žralok dlouhoploutvý na Elphinstone, kladivouni na Daedalu a Brothers, šedí útesoví a liškouni na vzdálených útesech. Sezóny a chování." },
      { href: "/zraloci-v-egypte", title: "Žraloci v Egyptě: jak velké je riziko", desc: "Jsou v Egyptě žraloci a je bezpečné se koupat a šnorchlovat? Co se stalo u Hurghady a Marsa Alamu, jak velké je riziko podle ISAF a 6 pravidel u moře." },
      { href: "/egypt", title: "Šnorchlování v Egyptě: co si zabalit (checklist zdarma)", desc: "Checklist od Sharky Paula: jaká maska, šnorchl a ploutve do Rudého moře, jak zvládnout proud a paniku a kde v Egyptě šnorchlovat jako začátečník." },
      { href: "/odpuzovace-zraloku", title: "Odpuzovače žraloků: co funguje a co ne", desc: "Fungují odpuzovače žraloků a magnetický náramek Sharkbanz? Vědci otestovali 5 výrobků na žralocích bílých. Měřitelně pomohl jen jeden a ani ten nic nezaručí." },
    ],
  },
  {
    title: "Žraloci bez mýtů",
    items: [
      { href: "/myty-o-zralocich", title: "9 mýtů o žralocích a co je pravda", desc: "Ucítí žralok kapku krve na kilometry? Pomůže oční kontakt nebo úder do žaber? Fakta podle odborných zdrojů. Sharky Paul vyvrací nejčastější mýty o žralocích." },
      { href: "/jak-zralok-vnima-svet", title: "Jak žralok vnímá svět: 6 smyslů žraloka", desc: "Jak daleko žralok slyší a ucítí krev? Vidí barvy? Co jsou Lorenziniho ampule? 6 smyslů žraloka podle ověřených zdrojů a proč je kapka krve na kilometry mýtus." },
      { href: "/proc-ocean-potrebuje-zraloky", title: "Proč oceán potřebuje žraloky", desc: "Proč jsou žraloci důležití pro oceán? Drží útesy a mořskou trávu v rovnováze. Od roku 1970 ubylo 71 % oceánských žraloků a rejnoků. Fakta podle NOAA a studií v Nature a Current Biology." },
      { href: "/gronsky-zralok", title: "Žralok grónský: žije přes 272 let, nejstarší samice 392 let", desc: "Jak dlouho žije žralok grónský (Somniosus microcephalus)? Nejméně 272 let, nejstarší samice 392 ± 120 let. Jak vědci určili věk, proč roste 1 cm za rok a jestli je slepý. Ověřená fakta se zdroji." },
      { href: "/zralok-megalodon", title: "Žralok megalodon: kdy žil a proč vyhynul", desc: "Žije megalodon ještě? Kdy žil, jak velký byl, proč vyhynul a proč nemůže žít v Mariánském příkopu. Fakta z Natural History Museum." },
      { href: "/nejvetsi-bili-zraloci", title: "Největší žralok bílý na světě: Deep Blue a skutečné rekordy", desc: "Jak velký je největší žralok bílý? Deep Blue, rekord 6,1 m z Kanady a proč 10metroví bílí žraloci nejsou doloženi. Ověřená fakta s odkazy na zdroje." },
      { href: "/zralok-bily", title: "Žralok bílý: velikost, věk a potrava", desc: "Jak velký je žralok bílý, čím se živí, jak dlouho žije a proč je ohrožený. Ověřená fakta z NOAA, Florida Museum a National Geographic." },
      { href: "/zralok-obrovsky", title: "Žralok obrovský: velikost a potrava", desc: "Žralok obrovský (veliký) je druhý největší žralok světa a žere jen plankton. Velikost, věk, ohrožení a odpověď, jestli je nebezpečný." },
      { href: "/zralok-tygri", title: "Žralok tygří: velikost a potrava", desc: "Žralok tygří: velikost, potrava, věk a ohrožení. Odpověď, jestli je nebezpečný pro lidi, podle National Geographic a Florida Museum." },
    ],
  },
  {
    title: "Příběhy z moře",
    items: [
      { href: "/uss-indianapolis", title: "USS Indianapolis: loď s bombou na Hirošimu a 4 dny mezi žraloky", desc: "Skutečný příběh USS Indianapolis: náklad pro bombu Little Boy, potopení za 12 minut, 4 dny ve vodě a žraloci longimanus. Co je pravda a co mýtus, s dobovými fotkami a zdroji." },
      { href: "/pirati-z-karibiku", title: "Piráti z Karibiku doopravdy", desc: "Černovous, Anne Bonny a Mary Read, Henry Morgan, Port Royal a Tortuga: co o skutečných pirátech říkají historické zdroje." },
    ],
  },
],
  toolsTitle: "Zdarma a do kapsy",
  tools: [
    { href: "/aplikace", title: "Aplikace Sharky Paul", desc: "Co dělat, když potkáš žraloka, kontrolní seznam a příručka Prevence. Funguje i offline." },
    { href: "/prirucka", title: "Příručka zdarma", desc: "Bezpečnost u moře a se žraloky v PDF ke stažení." },
    { href: "/kniha", title: "E-book Dovolená u moře bez průšvihu", desc: "První pomoc u moře, žraloci bez hysterie a bezpečné šnorchlování. 70 stran, 149 Kč." },
  ],
};

export const hubEn: HubContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/sharks",
  altUrl: "/zraloci",
  eyebrow: "Sharky Paul · Sharks & Ocean",
  title: "Sharks & Ocean",
  lead: "All articles in one place: how to stay safe by the sea and below the surface, sharks without myths and true stories from the sea. Every article lists its sources.",
  groups: [
  {
    title: "Stay safe by the sea",
    items: [
      { href: "/en/what-to-do-if-you-see-a-shark", title: "What to Do If You See a Shark: Snorkelling, Diving, Hammerheads", desc: "Saw a shark while snorkelling or diving? What to do step by step, what it means if a shark circles or bumps you, and how to behave around hammerheads. Based on Florida Museum and SharkSmart advice." },
      { href: "/en/respect-the-locals-diving-ethics", title: "Respect the Locals: 10 Rules for Ethical Diving and Travel", desc: "How to treat sharks, turtles, coral and local people: don't touch, don't feed, take nothing, cover up, buoys not anchors. Based on Green Fins and WWF." },
      { href: "/en/shark-bite-first-aid", title: "Shark Bite First Aid: 8 Steps That Matter", desc: "What to do after a shark bite: call for help, press on the wound, when to use a tourniquet and why small bites need a doctor. Based on DAN and 2025 guidelines." },
      { href: "/en/dangerous-marine-animals-egypt", title: "Dangerous Marine Animals in Egypt: First Aid", desc: "What you step on in Egypt: stonefish, lionfish, stingrays, sea urchins, fire coral, cone snails and moray eels." },
      { href: "/en/red-sea-sharks", title: "Sharks of the Red Sea: 8 Species You May Meet in Egypt", desc: "Which sharks live in the Red Sea and where to see them in Egypt: oceanic whitetips at Elphinstone, hammerheads at Daedalus and the Brothers, grey reef sharks and threshers on offshore reefs." },
      { href: "/en/red-sea-snorkeling-safety", title: "Safe Snorkeling in the Red Sea & Egypt: 9 Rules", desc: "How to snorkel safely in Egypt and the Red Sea: buddy, currents, warning signs, full-face masks, boats and the reef. Rules based on DAN and NOAA." },
      { href: "/en/shark-repellents", title: "Shark Repellents: What Works and What Doesn't", desc: "Do shark repellents and the SharkBanz magnetic bracelet work? Scientists tested 5 products on white sharks. Only one made a measurable difference, and none guarantees safety." },
    ],
  },
  {
    title: "Sharks without myths",
    items: [
      { href: "/en/shark-myths", title: "9 Shark Myths People Still Believe", desc: "Can a shark smell a drop of blood miles away? Does eye contact or punching the gills keep you safe? Evidence-based answers from Sharky Paul." },
      { href: "/en/how-sharks-sense-the-world", title: "How Sharks Sense the World: 6 Shark Senses", desc: "How far can a shark hear and smell blood? Can sharks see colour? What are the ampullae of Lorenzini? A shark's 6 senses from verified sources, and why the drop-of-blood story is a myth." },
      { href: "/en/why-the-ocean-needs-sharks", title: "Why the Ocean Needs Sharks", desc: "Why are sharks important to the ocean? They help keep coral reefs and seagrass in balance. Oceanic sharks and rays have declined by 71% since 1970. Facts from NOAA and studies in Nature and Current Biology." },
      { href: "/en/greenland-shark", title: "Greenland Shark Lifespan: The Longest-Living Vertebrate", desc: "How long do Greenland sharks live? At least 272 years; the oldest female was 392 ± 120. How scientists dated them, why they grow 1 cm a year and whether they are blind. Fact-checked, with sources." },
      { href: "/en/megalodon-shark", title: "Megalodon Shark: Is It Still Alive? Size, Age and Extinction", desc: "Is megalodon still alive? When the megalodon shark lived, how big it was, why it went extinct and why it can't hide in the Mariana Trench. Facts from the Natural History Museum." },
      { href: "/en/biggest-great-white-sharks", title: "Biggest Great White Shark Ever Recorded: Deep Blue and Real Records", desc: "How big is the biggest great white shark? Deep Blue, the 6.1 m Canadian record and why 10-metre great whites are not documented. Fact-checked, with sources." },
    ],
  },
  {
    title: "Stories from the sea",
    items: [
      { href: "/en/uss-indianapolis", title: "USS Indianapolis: The Hiroshima Bomb Ship and 4 Days Among Sharks", desc: "The true story of USS Indianapolis: Little Boy cargo, sunk in 12 minutes, 4 days in the water and oceanic whitetip sharks. Fact vs myth, with period photos and sources." },
    ],
  },
],
  toolsTitle: "Free tools",
  tools: [
    { href: "/en/app", title: "Sharky Paul app", desc: "What to do if you see a shark, a checklist and the Prevention guide. Works offline." },
    { href: "/en/book", title: "E-book Sea Holiday Survival Guide", desc: "First aid at sea, sharks without the hysteria and safe snorkelling. 72 pages." },
  ],
};
