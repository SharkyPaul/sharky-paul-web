import type { StepContent } from "../components/StepArticle";

// Článek „Žraloci v Rudém moři: které druhy můžeš potkat“ (CZ/EN).
// Fakta jen z uvedených zdrojů: Shawky & De Maddalena 2013 (Boll. Mus. St. Nat. Venezia 64),
// Bonfil & Abdallah 2004 (FAO), IUCN SSC – ISRA faktografické listy Elphinstone a Daedalus (2023),
// IUCN Red List (stav druhů), Spaet a kol. 2016 (Biological Conservation), IUCN 2017 (Arabian Sea report – ochrana v Egyptě),
// Daily News Egypt 2025 (satelitní značkování), redseasharks.org (sezónní grafy – částečně zkušenosti průvodců).
// Nic nepřidávat bez ověření.

const SOURCES_CS = [
  { name: "Shawky & De Maddalena (2013): Human impact on the presence of sharks at diving sites of the southern Red Sea, Egypt", url: "https://ahmedshawky.net/onewebmedia/Shawky%20and%20DeMaddalena_2013.pdf" },
  { name: "Bonfil & Abdallah (2004): Field identification guide to the sharks and rays of the Red Sea and Gulf of Aden (FAO)", url: "https://openknowledge.fao.org/server/api/core/bitstreams/68e11c9b-8bc2-47b0-9140-ac90ed1f01f9/content/y5080e.htm" },
  { name: "IUCN SSC – Important Shark and Ray Area: Elphinstone Reef", url: "https://sharkrayareas.org/portfolio-item/elphinstone-reef-isra" },
  { name: "IUCN SSC – Important Shark and Ray Area: Daedalus Reef", url: "https://sharkrayareas.org/portfolio-item/daedalus-reef-isra" },
  { name: "Spaet a kol. (2016): Ongoing decline of shark populations in the Eastern Red Sea (Biological Conservation)", url: "https://www.sciencedirect.com/science/article/pii/S0006320716302415" },
  { name: "IUCN (2017): Stav ochrany žraloků a rejnoků v Arabském moři a přilehlých vodách (vč. legislativy Egypta)", url: "https://portals.iucn.org/library/sites/library/files/documents/2017-035.pdf" },
  { name: "IUCN Red List – žralok šedý útesový", url: "https://www.iucnredlist.org/species/pdf/173433550" },
  { name: "IUCN Red List – žralok světloploutvý", url: "https://www.iucnredlist.org/species/39384/173436715" },
  { name: "IUCN Red List – žralok černoploutvý", url: "https://www.iucnredlist.org/species/39375/58303674" },
  { name: "IUCN Red List – kladivoun bronzový", url: "https://www.iucnredlist.org/species/39385/2918526" },
  { name: "IUCN Red List – liškoun pelagický", url: "https://www.iucnredlist.org/species/161597/68607857" },
  { name: "IUCN Red List – žralok tygří", url: "https://www.iucnredlist.org/species/39378/2913541" },
  { name: "IUCN Red List – žralok velrybí", url: "https://www.iucnredlist.org/species/19488/126673248" },
  { name: "Al Jazeera – smrtelný útok tygřího žraloka u Hurghady (červen 2023)", url: "https://www.aljazeera.com/news/2023/6/8/russian-man-killed-in-shark-attack-off-egypts-red-sea-resort" },
  { name: "ANSA – tygří žralok u Marsa Alamu (prosinec 2024)", url: "https://ansa.it/english/news/2024/12/30/tiger-shark-killed-italian-tourist-says-egypt_8d40d5cd-68ba-4226-b2ca-464112d69175.html" },
  { name: "Daily News Egypt (2025): Egypt zahájil satelitní sledování žraloků v Rudém moři", url: "https://www.dailynewsegypt.com/2025/06/28/egypt-launches-red-sea-shark-satellite-tracking-in-regional-first" },
  { name: "HEPCA – Longimanus Initiative (fotoidentifikace žraloků dlouhoploutvých)", url: "https://www.hepca.org/projects/conservation/longimanus-initiative" },
];

const SOURCES_EN = [
  { name: "Shawky & De Maddalena (2013): Human impact on the presence of sharks at diving sites of the southern Red Sea, Egypt", url: "https://ahmedshawky.net/onewebmedia/Shawky%20and%20DeMaddalena_2013.pdf" },
  { name: "Bonfil & Abdallah (2004): Field identification guide to the sharks and rays of the Red Sea and Gulf of Aden (FAO)", url: "https://openknowledge.fao.org/server/api/core/bitstreams/68e11c9b-8bc2-47b0-9140-ac90ed1f01f9/content/y5080e.htm" },
  { name: "IUCN SSC – Important Shark and Ray Area: Elphinstone Reef", url: "https://sharkrayareas.org/portfolio-item/elphinstone-reef-isra" },
  { name: "IUCN SSC – Important Shark and Ray Area: Daedalus Reef", url: "https://sharkrayareas.org/portfolio-item/daedalus-reef-isra" },
  { name: "Spaet et al. (2016): Ongoing decline of shark populations in the Eastern Red Sea (Biological Conservation)", url: "https://www.sciencedirect.com/science/article/pii/S0006320716302415" },
  { name: "IUCN (2017): The conservation status of sharks, rays and chimaeras in the Arabian Sea and adjacent waters (incl. Egypt's legislation)", url: "https://portals.iucn.org/library/sites/library/files/documents/2017-035.pdf" },
  { name: "IUCN Red List – Grey reef shark", url: "https://www.iucnredlist.org/species/pdf/173433550" },
  { name: "IUCN Red List – Whitetip reef shark", url: "https://www.iucnredlist.org/species/39384/173436715" },
  { name: "IUCN Red List – Blacktip reef shark", url: "https://www.iucnredlist.org/species/39375/58303674" },
  { name: "IUCN Red List – Scalloped hammerhead", url: "https://www.iucnredlist.org/species/39385/2918526" },
  { name: "IUCN Red List – Pelagic thresher", url: "https://www.iucnredlist.org/species/161597/68607857" },
  { name: "IUCN Red List – Tiger shark", url: "https://www.iucnredlist.org/species/39378/2913541" },
  { name: "IUCN Red List – Whale shark", url: "https://www.iucnredlist.org/species/19488/126673248" },
  { name: "Al Jazeera – fatal tiger shark attack near Hurghada (June 2023)", url: "https://www.aljazeera.com/news/2023/6/8/russian-man-killed-in-shark-attack-off-egypts-red-sea-resort" },
  { name: "ANSA – tiger shark near Marsa Alam (December 2024)", url: "https://ansa.it/english/news/2024/12/30/tiger-shark-killed-italian-tourist-says-egypt_8d40d5cd-68ba-4226-b2ca-464112d69175.html" },
  { name: "Daily News Egypt (2025): Egypt launches Red Sea shark satellite tracking", url: "https://www.dailynewsegypt.com/2025/06/28/egypt-launches-red-sea-shark-satellite-tracking-in-regional-first" },
  { name: "HEPCA – Longimanus Initiative (oceanic whitetip photo-ID)", url: "https://www.hepca.org/projects/conservation/longimanus-initiative" },
];

export const zralociRudeMoreCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/zraloci-v-rudem-mori",
  altUrl: "/en/red-sea-sharks",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Egypt · Rudé moře",
  title: "Žraloci v Rudém moři: 8 druhů, které můžeš potkat",
  lead: "V Rudém moři a Adenském zálivu je podle průvodce FAO (Bonfil a Abdallah, 2004) spolehlivě doloženo 49 druhů žraloků. Většinu z nich potápěč nikdy neuvidí. Tady je 8 druhů, které se v egyptské části Rudého moře opravdu potkávají – kde, kdy a jak se k nim chovat. Podle studie Shawkyho a De Maddaleny (2013) z egyptských lokalit a dat IUCN.",
  datePublished: "2026-12-14",
  steps: [
    {
      title: "Žralok šedý útesový (Carcharhinus amblyrhynchos)",
      text: "Typický žralok útesových stěn, v Indo-Pacifiku dorůstá nejméně 225 cm. Ve studii Shawkyho a De Maddaleny (2013) na egyptských potápěčských lokalitách byl třetím nejčastějším druhem: 61 jedinců, sám nebo ve skupinách až po pěti. IUCN ho od roku 2020 vede jako ohrožený (Endangered) – celosvětově ubylo odhadem kolem 59 % populace.",
    },
    {
      title: "Žralok světloploutvý (Triaenodon obesus)",
      text: "Štíhlý žralok s bílými špičkami hřbetní a ocasní ploutve, dorůstá kolem 2 m. Přes den často odpočívá na písku nebo pod korálovým blokem. Podle egyptské studie při přiblížení potápěčů odplave do hlubší vody a vrátí se, až odejdou. IUCN: zranitelný (Vulnerable, 2020).",
    },
    {
      title: "Žralok černoploutvý (Carcharhinus melanopterus)",
      text: "Pozná se podle černé špičky na hřbetní ploutvi. Drží se mělkých vod u útesů – IUCN uvádí hloubky do 75 m – a Egypt patří do jeho areálu. IUCN: zranitelný (Vulnerable, 2020).",
    },
    {
      title: "Žralok dlouhoploutvý (Carcharhinus longimanus)",
      text: "Oceánský žralok s dlouhými zaoblenými prsními ploutvemi s bílými skvrnami. Na Elphinstone Reef u Marsa Alamu se podle IUCN objevuje ve skupinách až 28 jedinců, nejčastěji v říjnu a listopadu; na Daedalu hlavně v říjnu a listopadu, ale už od května. Je zvědavý a podle Shawkyho a De Maddaleny se bojí potápěčů nejméně ze všech druhů – často krouží u hladiny u lodí. IUCN: kriticky ohrožený (Critically Endangered, 2019).",
    },
    {
      title: "Kladivoun bronzový (Sphyrna lewini)",
      text: "Kladivouni se na Daedalu podle IUCN v létě pravidelně shlukují do skupin až po deseti. Drží se v proudu, v hlubší vodě dál od útesu; u ostrovů Brothers je potápěči občas vidí i v 15 m. Jsou plaší: egyptská studie popisuje, že po zvuku signálního chrastítka odplouvají do hloubky. IUCN: kriticky ohrožený (Critically Endangered, 2019).",
    },
    {
      title: "Liškoun pelagický (Alopias pelagicus)",
      text: "Pozná se podle extrémně dlouhého horního laloku ocasní ploutve. V egyptské studii ho potápěči viděli 12krát, jednotlivě nebo v páru. Když se k němu potápěč přiblíží, odplave do volné vody. IUCN: ohrožený (Endangered, 2019).",
    },
    {
      title: "Žralok tygří (Galeocerdo cuvier)",
      text: "Velký žralok, se kterým jsou spojené vážné incidenty v Egyptě: u Hurghady v roce 2023 a u Marsa Alamu v roce 2024. V roce 2025 egyptské ministerstvo životního prostředí spolu s organizací HEPCA označilo satelitními vysílačkami tygří a dlouhoploutvé žraloky mimo jiné u ostrovů Brothers a na Elphinstone, aby vědci poznali jejich pohyb. IUCN: téměř ohrožený (Near Threatened, 2019).",
    },
    {
      title: "Žralok velrybí (Rhincodon typus)",
      text: "Největší ryba na světě, živí se planktonem a lidem nebezpečný není. V Rudém moři žije, ale v egyptské studii ho za šest měsíců potápěči viděli jen jednou. Když ho obklopily čluny a šnorchlaři, zanořil se a vynořil jinde. Drž odstup a nenech loď najíždět přímo k němu. IUCN: ohrožený (Endangered, 2025).",
    },
  ],
  signsTitle: "Kde a kdy je v Egyptě potkáš",
  signs: [
    "Elphinstone Reef (u Marsa Alamu): žralok dlouhoploutvý, nejvíc v říjnu a listopadu. Oblast IUCN zařadila mezi důležitá území pro žraloky a rejnoky (ISRA).",
    "Daedalus Reef (asi 90 km od pobřeží): kladivouni v létě, dlouhoploutví hlavně v říjnu a listopadu. Také ISRA.",
    "Ostrovy Brothers: kladivouni, občas už v 15 m. Na vzdálených útesech (Brothers, Daedalus, Elphinstone) potápěči v egyptské studii viděli také šedé útesové žraloky a liškouny (Shawky a De Maddalena, 2013).",
    "Mělké útesy u pláží: žijí tu spíš druhy mělkých útesů jako žralok černoploutvý nebo světloploutvý. Přesná data pro hotelové pláže nemáme.",
    "Sezóny jsou orientační. Grafy na webu Red Sea Sharks stojí zčásti na vědeckých datech a zčásti na zkušenostech průvodců.",
  ],
  worksTitle: "Respect the Locals: jak se k nim chovat",
  works: [
    "Nesahej na ně a nepronásleduj je. Podle egyptské studie se žralok po dotyku vzdálí a vrací se nervóznější.",
    "Nekrm je a nevyhazuj z lodi jídlo. Autoři studie popisují, že lákání na návnadu a večerní vyhazování zbytků z lodí může žraloky znervóznit a zvýšit riziko útoku.",
    "Drž se u skupiny a průvodce a dodržuj pokyny strážců mořského parku.",
    "Nepoužívej signální chrastítka ani hluk kvůli žralokům – kladivouni pak odplouvají.",
    "Když se k tobě žralok dlouhoploutvý přiblíží, zachovej klid, sleduj ho a plynule opusť vodu. Postup krok za krokem najdeš v článku Co dělat, když potkáš žraloka.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Kolik druhů žraloků žije v Rudém moři?",
      a: "Průvodce FAO (Bonfil a Abdallah, 2004) uvádí 49 druhů žraloků spolehlivě doložených v Rudém moři a Adenském zálivu. Na potápěčských lokalitách v Egyptě zaznamenala studie Shawkyho a De Maddaleny (2013) za šest měsíců 8 druhů.",
    },
    {
      q: "Který žralok je v Egyptě nejčastější?",
      a: "Na vzdálených útesech v egyptské studii byl nejčastější žralok dlouhoploutvý (123 jedinců), pak kladivoun bronzový (87) a žralok šedý útesový (61). Studie probíhala od června do listopadu 2008 a nezahrnuje pláže u hotelů.",
    },
    {
      q: "Je potápění se žraloky v Rudém moři nebezpečné?",
      a: "Incidenty jsou vzácné, ale stávají se. V egyptské studii se žraloci během 110 setkání chovali agresivně jen výjimečně, vždy šlo o žraloky dlouhoploutvé. Autoři to spojují s velkým množstvím lodí a lidí a s krmením žraloků z lodí. Dodržuj pokyny průvodce a na žraloky nesahej.",
    },
    {
      q: "Ubývá žraloků v Rudém moři?",
      a: "Na saúdskoarabské straně ano: Spaet a kol. (2016) naměřili u útesů výrazně méně žraloků než na jiných útesech světa a připisují to desetiletím intenzivního rybolovu. Egypt žraloky chrání – podle IUCN zakázal jejich lov a obchod s nimi v roce 2004 a od roku 2006 chrání všechny žraloky v teritoriálních vodách Rudého moře.",
    },
    {
      q: "Uvidím žraloka při šnorchlování u hotelu?",
      a: "Přesná data pro hotelové pláže nejsou. Druhy, které potápěči v egyptské studii vídali nejčastěji, se drží u vzdálených útesů a ostrovů. U pláže je mnohem větší riziko proud, únava a zvířata na útesu než žralok.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Chování žraloků, krizové situace, vybavení a kontrolní seznam v jednom PDF. Ulož si ji do mobilu před cestou do Egypta.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "Kousnutí žralokem: první pomoc v 8 krocích", url: "/prvni-pomoc-kousnuti-zralokem" },
    { label: "Šnorchlování v Egyptě: co si zabalit (checklist zdarma)", url: "/egypt" },
    { label: "Žraloci v Egyptě – jak velké je riziko a jak se chovat", url: "/zraloci-v-egypte" },
    { label: "Co dělat, když potkáš žraloka – krok za krokem", url: "/co-delat-kdyz-potkas-zraloka" },
    { label: "Šnorchlování v Rudém moři bezpečně: 9 pravidel", url: "/snorchlovani-rude-more" },
    { label: "Žralok tygří: fakta bez mýtů", url: "/zralok-tygri" },
  ],
  shareText: "Žraloci v Rudém moři 🦈 8 druhů, které v Egyptě můžeš potkat – pošli tomu, kdo jede na Elphinstone nebo Brothers",
  sourcesTitle: "Odborné zdroje",
  sources: SOURCES_CS,
  disclaimer: "Obecná informace. Nenahrazuje výcvik, pokyny průvodce, strážců mořského parku ani místních autorit.",
};

export const zralociRudeMoreEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/red-sea-sharks",
  altUrl: "/zraloci-v-rudem-mori",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Egypt · Red Sea",
  title: "Sharks of the Red Sea: 8 species you may meet",
  lead: "According to the FAO field guide (Bonfil & Abdallah, 2004), 49 shark species are reliably reported from the Red Sea and Gulf of Aden. Most divers will never see the majority of them. Here are 8 species that divers actually meet in Egypt's Red Sea – where, when and how to behave around them. Based on Shawky & De Maddalena (2013) and IUCN data.",
  datePublished: "2026-12-14",
  steps: [
    {
      title: "Grey reef shark (Carcharhinus amblyrhynchos)",
      text: "The classic reef-wall shark, growing to at least 225 cm. In Shawky & De Maddalena's 2013 study of Egyptian dive sites it was the third most common species: 61 individuals, alone or in groups of up to five. The IUCN has listed it as Endangered since 2020, with an estimated global decline of about 59%.",
    },
    {
      title: "Whitetip reef shark (Triaenodon obesus)",
      text: "A slender shark with white tips on its dorsal and tail fins, reaching about 2 m. By day it often rests on sand or under a coral head. In the Egyptian study it swam off to deeper water when divers approached and returned once they left. IUCN: Vulnerable (2020).",
    },
    {
      title: "Blacktip reef shark (Carcharhinus melanopterus)",
      text: "Recognisable by the black tip on its dorsal fin. It stays in shallow water near reefs – the IUCN gives a depth range down to 75 m – and Egypt is within its range. IUCN: Vulnerable (2020).",
    },
    {
      title: "Oceanic whitetip shark (Carcharhinus longimanus)",
      text: "An open-ocean shark with long, rounded, white-tipped pectoral fins. At Elphinstone Reef near Marsa Alam the IUCN reports aggregations of up to 28, peaking in October and November; at Daedalus mainly in October and November, but as early as May. It is curious, and Shawky & De Maddalena found it the least wary of divers of all species – often circling at the surface near boats. IUCN: Critically Endangered (2019).",
    },
    {
      title: "Scalloped hammerhead (Sphyrna lewini)",
      text: "At Daedalus, hammerheads predictably gather in summer in groups of up to ten, according to the IUCN. They hang in the current in deeper water away from the reef; at the Brothers divers sometimes see them at 15 m. They are shy: the Egyptian study describes them heading deep after a diver used a noise-making shaker. IUCN: Critically Endangered (2019).",
    },
    {
      title: "Pelagic thresher (Alopias pelagicus)",
      text: "Unmistakable thanks to its extremely long upper tail lobe. In the Egyptian study divers saw it 12 times, alone or in pairs. When approached it swims off into open water. IUCN: Endangered (2019).",
    },
    {
      title: "Tiger shark (Galeocerdo cuvier)",
      text: "A large shark linked to serious incidents in Egypt: near Hurghada in 2023 and near Marsa Alam in 2024. In 2025 Egypt's Ministry of Environment and HEPCA fitted satellite tags to tiger and oceanic whitetip sharks at sites including the Brothers and Elphinstone to learn how they move. IUCN: Near Threatened (2019).",
    },
    {
      title: "Whale shark (Rhincodon typus)",
      text: "The largest fish in the world, a plankton feeder that is harmless to people. It lives in the Red Sea, but in the six-month Egyptian study divers saw it only once. When boats and snorkelers crowded it, it dived and resurfaced elsewhere. Keep your distance and don't let the boat drive straight at it. IUCN: Endangered (2025).",
    },
  ],
  signsTitle: "Where and when to see them in Egypt",
  signs: [
    "Elphinstone Reef (near Marsa Alam): oceanic whitetips, peaking in October and November. The IUCN lists it as an Important Shark and Ray Area (ISRA).",
    "Daedalus Reef (about 90 km offshore): hammerheads in summer, oceanic whitetips mainly in October and November. Also an ISRA.",
    "Brothers Islands: hammerheads, sometimes as shallow as 15 m. At the offshore reefs (Brothers, Daedalus, Elphinstone) the Egyptian study also recorded grey reef sharks and pelagic threshers (Shawky & De Maddalena, 2013).",
    "Shallow reefs by the beach: home to shallow-reef species such as blacktip or whitetip reef sharks. There is no precise data for hotel beaches.",
    "Seasons are a guide only. The Red Sea Sharks charts are based partly on scientific data and partly on dive guides' experience.",
  ],
  worksTitle: "Respect the Locals: how to behave",
  works: [
    "Don't touch or chase them. In the Egyptian study a touched shark swam off and came back more nervous.",
    "Don't feed them or throw food off the boat. The study's authors describe how baiting and dumping leftovers at night can make sharks nervous and more likely to bite.",
    "Stay with your group and guide and follow marine park rangers' instructions.",
    "Don't use shakers or noise to get a shark's attention – hammerheads leave.",
    "If an oceanic whitetip comes close, stay calm, keep watching it and leave the water smoothly. See our step-by-step guide on what to do if you see a shark.",
  ],
  faqTitle: "FAQ",
  faq: [
    {
      q: "How many shark species live in the Red Sea?",
      a: "The FAO field guide (Bonfil & Abdallah, 2004) lists 49 shark species reliably reported from the Red Sea and Gulf of Aden. At Egyptian dive sites, Shawky & De Maddalena (2013) recorded 8 species over six months.",
    },
    {
      q: "Which shark is most common in Egypt?",
      a: "At the offshore reefs in the Egyptian study, the oceanic whitetip was most common (123 individuals), followed by the scalloped hammerhead (87) and the grey reef shark (61). The study ran from June to November 2008 and did not cover hotel beaches.",
    },
    {
      q: "Is diving with sharks in the Red Sea dangerous?",
      a: "Incidents are rare but do happen. In the Egyptian study sharks behaved aggressively in only a handful of 110 encounters, all involving oceanic whitetips. The authors link this to crowds of boats and divers and to sharks being fed from boats. Follow your guide and don't touch sharks.",
    },
    {
      q: "Are sharks declining in the Red Sea?",
      a: "On the Saudi side, yes: Spaet et al. (2016) recorded far fewer sharks on reefs than elsewhere in the world and blame decades of heavy fishing. Egypt protects sharks – according to the IUCN it banned shark fishing and trade in 2004 and has protected all sharks in its Red Sea territorial waters since 2006.",
    },
    {
      q: "Will I see a shark snorkeling at my hotel?",
      a: "There is no precise data for hotel beaches. The species divers saw most often in the Egyptian study stay around offshore reefs and islands. At the beach, currents, fatigue and reef animals are a much bigger risk than sharks.",
    },
  ],
  guideTitle: "Get the free Prevention guide",
  guideText: "Shark behaviour, emergencies, gear and a checklist in one PDF (Czech). Save it to your phone before your trip to Egypt.",
  guideCta: "Download the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "Shark bite first aid: 8 steps", url: "/en/shark-bite-first-aid" },
    { label: "What to do if you see a shark – step by step", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "Safe snorkeling in the Red Sea: 9 rules", url: "/en/red-sea-snorkeling-safety" },
    { label: "Dangerous marine animals on Egypt's beaches", url: "/en/dangerous-marine-animals-egypt" },
    { label: "Why the ocean needs sharks", url: "/en/why-the-ocean-needs-sharks" },
    { label: "Snorkeling in Egypt: packing checklist (Czech)", url: "/egypt" },
  ],
  shareText: "Sharks of the Red Sea 🦈 8 species you may meet in Egypt – send it to a friend heading to Elphinstone or the Brothers",
  sourcesTitle: "Sources",
  sources: SOURCES_EN,
  disclaimer: "General information. Not a substitute for training or instructions from your guide, marine park rangers and local authorities.",
};
