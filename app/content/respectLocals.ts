import type { StepContent } from "../components/StepArticle";

// Článek „Respect the Locals: etika potápění a cestování“ (CZ/EN). Zdroje otevřené a ověřené 28. 12. 2026:
// Green Fins Egypt (CDWS: Code of Conduct, Icons Explained), Green Fins Best Practice for Divers,
// WWF / Project AWARE / Manta Trust (2017) Responsible Shark & Ray Tourism, phys.org (2017),
// Euronews (2022) o kotvicích HEPCA, HEPCA (rok založení 1992), US National Park Service (opalovací krémy),
// GOV.UK FCDO a Smartraveller (Egypt – místní zákony a zvyky).
// Nepřidávat čísla ani zákony bez ověření (např. konkrétní egyptské pokuty za korály – NEOVĚŘENO, proto nejsou v textu).

const sources = (cs: boolean) => [
  { name: cs ? "Green Fins Egypt (CDWS): Pravidla šetrného potápění a šnorchlování – vysvětlení" : "Green Fins Egypt (CDWS): Environmentally friendly diving and snorkelling – icons explained", url: "https://cdws.travel/downloads/rulesAndRegulations/144ea-GF_Egy_Eng_IconsExplained_A4.pdf" },
  { name: cs ? "Green Fins Egypt (CDWS): Kodex členů – potápěčských center" : "Green Fins Egypt (CDWS): Code of conduct for member operators", url: "https://cdws.travel/downloads/rulesAndRegulations/8c1d1-GF_Egy_Eng_CodeofConduct_A4.pdf" },
  { name: cs ? "Green Fins: Doporučená praxe pro potápěče" : "Green Fins: Best practice for divers", url: "https://www.diveagainstdebris.org/sites/www.diveagainstdebris.org/files/2023-03/GF_All_Eng_BestPracticeDiver_A4.pdf" },
  { name: "WWF, Project AWARE, The Manta Trust (2017): Responsible Shark and Ray Tourism – A Guide to Best Practice", url: "https://www.wwf.de/fileadmin/fm-wwf/Publikationen-PDF/Sharks-and-rays-bestpractice-guide.pdf" },
  { name: cs ? "Phys.org (2017): První pravidla pro odpovědnou turistiku za žraloky a rejnoky" : "Phys.org (2017): World's first-ever best practice for responsible shark and ray tourism", url: "https://phys.org/news/2017-03-world-first-ever-best-practice-responsible-shark.html" },
  { name: cs ? "Euronews (2022): Největší systém kotevních bójí na světě chrání egyptské korály" : "Euronews (2022): How the largest mooring system in the world is saving Egypt's corals", url: "https://www.euronews.com/2022/01/24/how-the-largest-mooring-system-in-the-world-is-saving-egypt-s-corals" },
  { name: "HEPCA: Always, keeping anchors away!", url: "https://www.hepca.org/news/always,-keeping-anchors-away!" },
  { name: cs ? "US National Park Service: Opalovací krémy a korálové útesy" : "US National Park Service: Sunscreen and coral reefs", url: "https://www.nps.gov/subjects/oceans/sunscreen.htm" },
  { name: "US National Park Service: Protect yourself and protect the reef", url: "https://www.nps.gov/articles/protect-yourself-and-protect-the-reef.htm" },
  { name: cs ? "GOV.UK: Egypt – místní zákony a zvyky" : "GOV.UK: Egypt – local laws and customs", url: "https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security" },
  { name: cs ? "Smartraveller (Austrálie): Egypt" : "Smartraveller (Australia): Egypt", url: "https://www.smartraveller.gov.au/destinations/africa/egypt" },
];

export const respectLocalsCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/respect-the-locals-etika-potapeni",
  altUrl: "/en/respect-the-locals-diving-ethics",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Respect the Locals",
  title: "Respect the Locals: 10 pravidel etiky pod vodou i na cestách",
  lead: "„Locals“ jsou pro mě žraloci, želvy, korály i lidé, kteří u moře žijí. Jsme u nich na návštěvě. Tady je 10 pravidel, jak se pod vodou i na souši chovat tak, aby tam útes, zvířata i pohostinnost zůstaly i pro další. Vycházím z pravidel Green Fins, která pro Egypt zveřejňuje CDWS, z průvodce WWF a z cestovních rad vlád.",
  heroImage: {
    src: "/images/brand/hero-turtle-800.webp",
    alt: "Potápěč plave s odstupem za mořskou želvou, která se pase na mořské trávě",
    width: 800,
    height: 666,
  },
  datePublished: "2026-12-28",
  steps: [
    {
      title: "Dívej se, nesahej",
      text: "Žádné hlazení želvy, chytání za ploutev ani honění ryb. Green Fins vysvětluje proč: dotek zvíře stresuje, může přenést nemoc a stírá mu ochranný povlak. Nech zvíře, ať si samo určí, jak blízko k tobě připluje. Když odplouvá, nepronásleduj ho.",
    },
    {
      title: "Nekrm ryby ani žraloky",
      text: "Krmené ryby si zvyknou na potravu od lidí a bývají k potápěčům agresivnější. Když přestanou spásat řasy, řasy mohou přerůst korály (Green Fins). U žraloků je to ještě citlivější: krmení podle Green Fins mění jejich chování a učí je spojovat lodě a lidi s jídlem. Průvodce WWF, Project AWARE a Manta Trust (2017) označuje lákání žraloků návnadou za velmi sporné a ruční krmení za nebezpečné kvůli riziku náhodného kousnutí.",
    },
    {
      title: "Drž se nad útesem: vztlak a ploutve",
      text: "Nejvíc škod na korálech podle Green Fins nadělají ploutve. Korál roste pomalu a snadno se zlomí – a ty se o něj pořežeš. Trénuj vyvážení, drž se výš nad útesem, ploutve nahoru, ať nevíříš písek. Zvířený sediment korály zakryje a omezí jim fotosyntézu. Hadice a konzola ať ti nevisí a nedrhnou o dno.",
    },
    {
      title: "Na hladině vesta, na útesu nikdy nestoupej",
      text: "Šnorchluješ? Green Fins doporučuje plaveckou vestu. Udrží tě nahoře, takže se nemusíš stavět na korál, když se chceš nadechnout nebo upravit masku. Do vody vstupuj z písku nebo z mola, ne přes útes.",
    },
    {
      title: "Bez rukavic",
      text: "Rukavice svádí k tomu, chytat se korálů. Green Fins upozorňuje, že dávají falešný pocit bezpečí, mohou šířit nemoci a před nebezpečnými živočichy tě stejně neochrání. Když chceš ochranu proti odřeninám, řeš ji vyvážením a odstupem, ne rukavicemi.",
    },
    {
      title: "Nic si neodnášej, nic nekupuj z moře",
      text: "Ani prázdnou mušli: i ta je pro někoho domov nebo potrava. Green Fins dodává, že sběr může být nelegální. Nekupuj suvenýry z korálů, mušlí, želvích krunýřů ani žraločích zubů: dokud se kupuje, sbírá se a zabíjí dál. Platí staré potápěčské heslo: „Odnes si jen fotky, nech tam jen bubliny.“",
    },
    {
      title: "Fotka nesmí stát víc než zvíře",
      text: "Foťák nepokládej na útes, zvířata nepřesouvej ani neplaš kvůli lepšímu záběru (Green Fins). Když je u jednoho zvířete moc lidí, počkej nebo plav dál. Nejlepší záběr je ten, na kterém se zvíře chová přirozeně.",
    },
    {
      title: "Chraň kůži tričkem, ne chemií",
      text: "Americká správa národních parků (NPS) našla u útesů vysoké koncentrace látek z opalovacích krémů, jako je oxybenzon, oktinoxát a avobenzon, a uvádí, že mohou korálům škodit. Doporučuje UV tričko (lycru), stín a na odkrytou kůži krém jen s minerálními filtry – oxidem zinečnatým nebo titaničitým. Pozor: nápis „reef-friendly“ na obalu podle NPS nic nezaručuje, čti složení.",
    },
    {
      title: "Vyber si centrum, které má respekt",
      text: "Dobré centrum dává ekologický briefing, vyvazuje loď na bójku místo kotvení na útesu a nekrmí zvířata. V Rudém moři instaluje organizace HEPCA kotevní bóje od roku 1995. Podle Euronews (2022) jich je přes 1 400 a jedna kotva může podle odborníka citovaného v článku poškodit zhruba metr čtvereční útesu naráz. Zeptej se, jestli je centrum členem Green Fins.",
    },
    {
      title: "Respektuj i lidi na souši",
      text: "Mimo resort se oblékej skromněji, hlavně v mešitách, na trzích a na venkově (GOV.UK, Smartraveller). Než někoho vyfotíš, zeptej se: podle britské vlády egyptská pravidla vyžadují souhlas a fotit děti je zakázáno. Nefoť vojenské objekty. Dron do Egypta bez povolení ministerstva obrany nevoz. Během ramadánu přes den nejez, nepij a nekuř na veřejnosti. A kupuj od místních – průvodci, lodníci a kuchaři jsou ti, kdo tu žijí.",
    },
  ],
  signsTitle: "Čemu se vyhnout",
  signs: [
    "Výletům, kde se žraloci, ryby nebo delfíni lákají krmením, a fotkám s „nakrmeným“ zvířetem.",
    "Hlazení, ježdění nebo držení zvířat kvůli fotce – i když to průvodce nabízí.",
    "Lodím, které kotví na útesu, i když je poblíž bójka.",
    "Suvenýrům z korálů, mušlí, želvoviny a žraločích zubů a restauracím, které nabízejí žraločí produkty (Green Fins).",
    "Vyhazování čehokoli do moře, včetně nedopalků. Odpadky z moře sbírej, jen když je to bezpečné a nic v nich nežije.",
  ],
  worksTitle: "Co dělat místo toho",
  works: [
    "Před ponorem si poslechni briefing a drž se průvodce. Zeptej se na pravidla místní rezervace.",
    "Porušení pravidel nahlas průvodci nebo vedoucímu centra. Green Fins to výslovně doporučuje.",
    "Přidej se k úklidu pláže nebo útesu, pokud ho centrum pořádá.",
    "Měj vlastní láhev na vodu a tašku. Méně plastu na lodi je méně plastu v moři.",
    "Ptej se a poslouchej. Místní průvodci znají útes líp než jakýkoli článek, včetně tohohle.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Co znamená Respect the Locals?",
      a: "Respekt k mořským zvířatům, která jsou doma pod vodou, i k lidem, kteří u moře žijí. Jsme tam hosté: nesaháme, nekrmíme, nic neodnášíme a chováme se slušně i na souši.",
    },
    {
      q: "Je krmení žraloků špatné?",
      a: "Green Fins krmení žraloků nepodporuje, protože mění jejich chování a učí je spojovat lidi a lodě s potravou. Průvodce WWF, Project AWARE a Manta Trust ho označuje za velmi sporné a radí: kde jde žraloky vidět bez návnady, žádnou nepoužívat. Ruční krmení je podle něj nebezpečné.",
    },
    {
      q: "Smím si z pláže v Egyptě vzít mušli nebo kus korálu?",
      a: "Nedělej to. Green Fins radí neodnášet nic, živé ani mrtvé, protože i prázdné mušle mají v ekosystému svou roli, a upozorňuje, že to může být nelegální. Konkrétní egyptské tresty jsme z oficiálního zdroje neověřili, takže je tu neuvádíme.",
    },
    {
      q: "Jsou krémy „reef-safe“ opravdu bezpečné pro korály?",
      a: "Nálepka nic nezaručuje. NPS radí číst složení a vybírat krémy jen s oxidem zinečnatým nebo titaničitým. Nejjistější je zakrýt kůži UV tričkem a krémem mazat jen to, co zůstane odkryté.",
    },
    {
      q: "Proč se nemám dotýkat želvy, když se nebojí?",
      a: "Dotek zvíře stresuje, může přenést nemoc a poškodit ochranný povlak na kůži (Green Fins). To, že neuteče, neznamená, že je mu to příjemné. Užij si ji z odstupu.",
    },
    {
      q: "Jak poznám odpovědné potápěčské centrum?",
      a: "Dává ekologický briefing, používá bójky místo kotvy, nekrmí zvířata, neprodává korály ani mořské živočichy a vysvětluje, proč pravidla platí. Členství v Green Fins je dobrá známka.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Chování žraloků, krizové situace, vybavení a kontrolní seznam v jednom PDF. Ulož si ji do mobilu, ať ji máš u moře i bez signálu.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "Šnorchlování v Egyptě: co si zabalit (checklist zdarma)", url: "/egypt" },
    { label: "Šnorchlování v Rudém moři bezpečně: 9 pravidel", url: "/snorchlovani-rude-more" },
    { label: "Proč oceán potřebuje žraloky", url: "/proc-ocean-potrebuje-zraloky" },
    { label: "Žraloci v Rudém moři: 8 druhů, které můžeš potkat", url: "/zraloci-v-rudem-mori" },
    { label: "Kousnutí žralokem: první pomoc v 8 krocích", url: "/prvni-pomoc-kousnuti-zralokem" },
  ],
  shareText: "Respect the Locals 🐢🦈 10 pravidel, jak se chovat pod vodou i na cestách. Pošli to parťákovi, se kterým jedeš k moři",
  sourcesTitle: "Zdroje",
  sources: sources(true),
  disclaimer: "Obecná informace. Nenahrazuje výcvik, briefing potápěčského centra ani místní předpisy. Pravidla se mohou lišit podle lokality – vždy se řiď průvodce a místních úřadů.",
};

export const respectLocalsEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/respect-the-locals-diving-ethics",
  altUrl: "/respect-the-locals-etika-potapeni",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Respect the Locals",
  title: "Respect the Locals: 10 rules for ethical diving and travel",
  lead: "To me, the “locals” are the sharks, turtles and corals – and the people who live by the sea. We're their guests. Here are 10 rules for behaving underwater and on land so the reef, the animals and the welcome are still there for the next visitor. They're based on the Green Fins guidelines published for Egypt by the CDWS, a WWF guide and government travel advice.",
  heroImage: {
    src: "/images/brand/hero-turtle-800.webp",
    alt: "A diver keeps his distance behind a sea turtle grazing on seagrass",
    width: 800,
    height: 666,
  },
  datePublished: "2026-12-28",
  steps: [
    {
      title: "Look, don't touch",
      text: "No stroking turtles, grabbing fins or chasing fish. Green Fins explains why: contact stresses animals, can pass on disease and rubs off their protective coating. Let the animal decide how close it comes. If it swims away, don't follow.",
    },
    {
      title: "Don't feed fish or sharks",
      text: "Fed fish get used to food from people and become more aggressive towards divers. When they stop grazing algae, algae can smother corals (Green Fins). With sharks it's even more sensitive: Green Fins says feeding changes their behaviour and teaches them to link boats and people with food. The WWF, Project AWARE and Manta Trust guide (2017) calls luring sharks with bait highly controversial and hand-feeding unsafe because of the risk of accidental bites.",
    },
    {
      title: "Stay above the reef: buoyancy and fins",
      text: "According to Green Fins, fins cause most contact damage to coral. Coral grows slowly and breaks easily – and it will cut you. Work on your buoyancy, stay high over the reef and keep your fins up so you don't stir up sand. Sediment covers corals and cuts their photosynthesis. Secure your hoses and gauges so nothing drags.",
    },
    {
      title: "Wear a vest at the surface, never stand on the reef",
      text: "Snorkelling? Green Fins recommends a life jacket. It keeps you afloat so you never need to stand on coral to breathe or fix your mask. Enter the water from sand or a jetty, not across the reef.",
    },
    {
      title: "No gloves",
      text: "Gloves tempt people to hold on to coral. Green Fins says they give a false sense of protection, can spread disease and won't protect you from dangerous marine life anyway. If you want to avoid scrapes, solve it with buoyancy and distance, not gloves.",
    },
    {
      title: "Take nothing, buy nothing from the sea",
      text: "Not even an empty shell: it's someone's home or food. Green Fins adds that collecting may be illegal. Don't buy souvenirs made of coral, shells, turtle shell or shark teeth: as long as people buy, the collecting and killing goes on. The old diver's motto applies: “Take nothing but pictures, leave nothing but bubbles.”",
    },
    {
      title: "No photo is worth more than the animal",
      text: "Don't rest your camera on the reef and don't move or disturb animals for a better shot (Green Fins). If too many people crowd one animal, wait or move on. The best shot shows an animal behaving naturally.",
    },
    {
      title: "Cover up instead of using chemicals",
      text: "The US National Park Service has detected high concentrations of sunscreen chemicals such as oxybenzone, octinoxate and avobenzone near reefs and says they can harm corals. It recommends a UV shirt (rash guard), shade, and on exposed skin sunscreen with only mineral filters – zinc oxide or titanium dioxide. Note: a “reef-friendly” label guarantees nothing, according to the NPS. Read the ingredients.",
    },
    {
      title: "Choose a dive centre that shows respect",
      text: "A good centre gives an environmental briefing, ties the boat to a mooring buoy instead of anchoring on the reef, and doesn't feed wildlife. In the Red Sea, the NGO HEPCA has been installing mooring buoys since 1995. Euronews (2022) reports more than 1,400 of them, and an expert quoted in the article says one anchor can damage about a square metre of reef at a time. Ask whether the centre is a Green Fins member.",
    },
    {
      title: "Respect people on land too",
      text: "Outside resorts, dress modestly, especially in mosques, markets and rural areas (GOV.UK, Smartraveller). Ask before you photograph anyone: according to the UK government, Egyptian rules require consent and photographing children is prohibited. Don't photograph military sites. Don't bring a drone into Egypt without Ministry of Defence permission. During Ramadan, don't eat, drink or smoke in public in daylight. And spend your money locally – the guides, boat crews and cooks are the people who live there.",
    },
  ],
  signsTitle: "What to avoid",
  signs: [
    "Trips where sharks, fish or dolphins are lured with food, and photos with a “fed” animal.",
    "Stroking, riding or holding animals for a photo – even when the guide offers it.",
    "Boats that anchor on the reef when a mooring buoy is nearby.",
    "Souvenirs made of coral, shells, turtle shell or shark teeth, and restaurants selling shark products (Green Fins).",
    "Throwing anything into the sea, including cigarette butts. Pick up litter only when it's safe and nothing lives in it.",
  ],
  worksTitle: "What to do instead",
  works: [
    "Listen to the briefing and follow your guide. Ask about the rules of the local marine park.",
    "Report violations to your guide or the dive centre manager. Green Fins explicitly recommends it.",
    "Join a beach or reef clean-up if your dive centre runs one.",
    "Bring your own water bottle and bag. Less plastic on the boat means less plastic in the sea.",
    "Ask and listen. Local guides know the reef better than any article, including this one.",
  ],
  faqTitle: "FAQ",
  faq: [
    {
      q: "What does Respect the Locals mean?",
      a: "Respect for the marine animals that live underwater and for the people who live by the sea. We're guests: we don't touch, don't feed, take nothing, and behave well on land too.",
    },
    {
      q: "Is shark feeding bad?",
      a: "Green Fins doesn't support shark feeding because it changes their behaviour and teaches them to link people and boats with food. The WWF, Project AWARE and Manta Trust guide calls it highly controversial and advises not using bait where sharks can be seen without it. It calls hand-feeding unsafe.",
    },
    {
      q: "Can I take a shell or a piece of coral from a beach in Egypt?",
      a: "Don't. Green Fins advises taking nothing, dead or alive, because even empty shells play a role in the ecosystem, and warns it may be illegal. We haven't verified specific Egyptian penalties from an official source, so we don't list them here.",
    },
    {
      q: "Are “reef-safe” sunscreens really safe for coral?",
      a: "The label guarantees nothing. The NPS advises reading the ingredients and choosing sunscreens with only zinc oxide or titanium dioxide. The surest option is covering up with a UV shirt and putting sunscreen only on skin that stays exposed.",
    },
    {
      q: "Why shouldn't I touch a turtle if it isn't scared?",
      a: "Touch stresses animals, can pass on disease and damages their protective coating (Green Fins). Not swimming away doesn't mean it enjoys it. Enjoy it from a distance.",
    },
    {
      q: "How do I recognise a responsible dive centre?",
      a: "It gives an environmental briefing, uses mooring buoys instead of anchors, doesn't feed wildlife, doesn't sell coral or marine life, and explains why the rules exist. Green Fins membership is a good sign.",
    },
  ],
  guideTitle: "Free shark safety guide",
  guideText: "Shark behaviour, emergencies, gear and a checklist in one PDF. Save it to your phone so you have it by the sea, even with no signal.",
  guideCta: "Download the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "Safe snorkeling in the Red Sea: 9 rules", url: "/en/red-sea-snorkeling-safety" },
    { label: "Why the ocean needs sharks", url: "/en/why-the-ocean-needs-sharks" },
    { label: "Sharks of the Red Sea: 8 species you may meet", url: "/en/red-sea-sharks" },
    { label: "Shark bite first aid: 8 steps", url: "/en/shark-bite-first-aid" },
    { label: "Dangerous marine animals in Egypt: first aid", url: "/en/dangerous-marine-animals-egypt" },
  ],
  shareText: "Respect the Locals 🐢🦈 10 rules for behaving underwater and on the road. Send it to your dive buddy",
  sourcesTitle: "Sources",
  sources: sources(false),
  disclaimer: "General information only. It does not replace training, your dive centre's briefing or local regulations. Rules vary by location – always follow your guide and local authorities.",
};
