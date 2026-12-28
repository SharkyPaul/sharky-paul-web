import type { StepContent } from "../components/StepArticle";

// Článek „Šnorchlování v Rudém moři bezpečně“ (CZ/EN).
// Fakta jen z uvedených zdrojů: DAN (Travelers Medical Guide), Hawaii Ocean Safety,
// NWS/NOAA (rip currents), BSAC, Foti a kol. 2022 (Hawai'i J Health Soc Welf), GOV.UK.
// Zdroje nejsou specifické pro Rudé moře – jde o obecná pravidla bezpečného šnorchlování.
// Nic nepřidávat bez ověření.

const SOURCES_CS = [
  { name: "DAN – Water-Related Injuries: Snorkeling and Scuba Diving", url: "https://dan.org/health-medicine/travelers-medical-guide/travel-related-injuries/water-related-injuries-snorkeling-and-scuba-diving/" },
  { name: "Hawaii Ocean Safety – Snorkeling Safety (vč. celoobličejových masek)", url: "https://oceansafety.hawaii.gov/snorkeling-safety/" },
  { name: "Foti, Wilcox, Goto (2022): Factors Contributing to Snorkel Drowning in Hawai'i", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8899085" },
  { name: "NOAA / National Weather Service – jak přežít ve zpětném proudu", url: "https://www.weather.gov/safety/ripcurrent-surviving" },
  { name: "BSAC – Snorkelling Tips", url: "https://www.bsac.com/advice-and-support/club-support/snorkelling-support/snorkelling-tips" },
  { name: "GOV.UK – Egypt: safety and security (výlety a lodě v Rudém moři)", url: "https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security" },
  { name: "GOV.UK – Egypt: getting help (tísňová čísla)", url: "https://www.gov.uk/foreign-travel-advice/egypt/getting-help" },
];

const SOURCES_EN = [
  { name: "DAN – Water-Related Injuries: Snorkeling and Scuba Diving", url: "https://dan.org/health-medicine/travelers-medical-guide/travel-related-injuries/water-related-injuries-snorkeling-and-scuba-diving/" },
  { name: "Hawaii Ocean Safety – Snorkeling Safety (incl. full-face masks)", url: "https://oceansafety.hawaii.gov/snorkeling-safety/" },
  { name: "Foti, Wilcox, Goto (2022): Factors Contributing to Snorkel Drowning in Hawai'i", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8899085" },
  { name: "NOAA / National Weather Service – How to survive a rip current", url: "https://www.weather.gov/safety/ripcurrent-surviving" },
  { name: "BSAC – Snorkelling Tips", url: "https://www.bsac.com/advice-and-support/club-support/snorkelling-support/snorkelling-tips" },
  { name: "GOV.UK – Egypt: safety and security (Red Sea trips and boats)", url: "https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security" },
  { name: "GOV.UK – Egypt: getting help (emergency numbers)", url: "https://www.gov.uk/foreign-travel-advice/egypt/getting-help" },
];

export const snorchlovaniCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/snorchlovani-rude-more",
  altUrl: "/en/red-sea-snorkeling-safety",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Egypt · Rudé moře",
  title: "Šnorchlování v Rudém moři bezpečně: 9 pravidel",
  lead: "Šnorchlování vypadá jako nejbezpečnější věc u moře. Podle Divers Alert Network (DAN) je ale hlavním rizikem šnorchlařů utonutí, ne žraloci. Tady je 9 pravidel podle DAN, havajské služby Ocean Safety a amerického NOAA, se kterými si útes v Egyptě užiješ a vrátíš se domů.",
  datePublished: "2026-12-07",
  steps: [
    {
      title: "Plav dobře, ne jen „nějak“",
      text: "Havajská služba Ocean Safety píše, že šnorchlař má být zkušený plavec v moři, který zná vlny a proudy. DAN dodává, že většina šnorchlařů nemá pořádný výcvik, protože šnorchlování považují za neškodné. Nejsi si ve vodě jistý? Vezmi si plovací vestu nebo jinou pomůcku určenou ke šnorchlování a začni u pláže, kde dosáhneš na písek.",
    },
    {
      title: "Nikdy sám",
      text: "Šnorchluj vždycky s parťákem. Britská potápěčská federace BSAC doporučuje jako minimum tři lidi: dvojici ve vodě, která na sebe vidí, a jednoho člověka na břehu. Když se zanořuješ, platí „jeden nahoře, jeden dole“ – nikdy se nepotápějte oba najednou.",
    },
    {
      title: "Zjisti podmínky, než skočíš",
      text: "DAN radí vždycky se zeptat na místní podmínky a skrytá nebezpečí. Silný vítr, vlny a proud jsou podle Ocean Safety špatné podmínky na šnorchlování. U potápěčského centra, na molu nebo u plavčíka se zeptej, kudy jde proud a kde se vylézá ven. Havajská služba uvádí, že nejlepší bývají ranní hodiny, a nedoporučuje šnorchlovat za svítání, za soumraku ani v kalné vodě. Platí pravidlo NOAA: když váháš, do vody nelez.",
    },
    {
      title: "Šetři síly",
      text: "Nech se nést na hladině a kopej ploutvemi, jen když potřebuješ. DAN upozorňuje, že námaha výrazně zkracuje, jak dlouho vydržíš bez dechu. Havajská studie utonutí při šnorchlování (Foti a kol., 2022) popisuje u přeživších dušnost, narůstající únavu a slabost, často po mimořádné námaze. Plav pomalu a nehoň se za každou rybou.",
    },
    {
      title: "Varovné signály: hned ven z vody",
      text: "Dušnost, nezvyklá únava, slabost, točení hlavy, zmatenost nebo bolest hlavy znamenají jediné: sundej šnorchl, dej znamení parťákovi a vylez z vody. DAN uvádí, že náhlá zástava srdce a otok plic při ponoření jsou pravděpodobnější u starších lidí a u lidí s vysokým tlakem nebo nemocí srdce. Pokud to je tvůj případ, poraď se před dovolenou s lékařem.",
    },
    {
      title: "Bez hyperventilace před zanořením",
      text: "Rychlé hluboké dýchání před potopením na nádech zvyšuje riziko bezvědomí z nedostatku kyslíku. DAN doporučuje hyperventilaci vůbec nedělat a před zanořením se nadechnout zhluboka nejvýš jednou nebo dvakrát. Zdravý mladý člověk podle DAN v klidu na hladině obvykle vydrží bez dechu jednu až dvě minuty, při námaze mnohem méně.",
    },
    {
      title: "Celoobličejová maska: opatrně",
      text: "Že celoobličejové masky zvyšují riziko utonutí, zatím není doloženo. Havajské úřady to podle Ocean Safety zkoumají a důkazů je zatím málo. Doporučují dýchat jen nosem, pomalu a klidně. Masku ani šnorchl nepoužívej, když se ti v nich nedýchá dobře už na souši, nebo když je neumíš rychle sundat. Při točení hlavy nebo bolesti hlavy je hned sundej.",
    },
    {
      title: "Pozor na lodě a výlety",
      text: "DAN radí držet se ve vyznačených chráněných zónách a hlídat lodní provoz kolem sebe. Na výletech lodí v Rudém moři se podle britského ministerstva zahraničí bezpečnostní standardy provozovatelů hodně liší. Rezervuj přes renomovanou cestovku nebo centrum, chtěj bezpečnostní instruktáž a zkontroluj, že pojištění kryje záchranu na moři – egyptské úřady podle GOV.UK zahájí záchrannou akci, až když mají zaručenou platbu.",
    },
    {
      title: "Respect the Locals: na nic nesahej",
      text: "Dívej se, ale nesahej na korály ani zvířata a nikdy nestoupej na útes. Chráníš tím útes i sebe – na útesu žijí ježovky, ohnivý korál nebo perutýni. Žraloci jsou u šnorchlování vzácnost: útoky jsou podle GOV.UK vzácné, ale v oblasti Rudého moře se staly. Sleduj proto pokyny místních úřadů a průvodce.",
    },
  ],
  signsTitle: "Kdy do vody nelézt",
  signs: [
    "Fouká silný vítr, jsou vlny nebo vidíš silný proud.",
    "Jsi sám a nikdo na břehu neví, že jsi ve vodě.",
    "Je svítání, soumrak, tma nebo kalná voda.",
    "Jsi unavený, nachlazený nebo se necítíš dobře.",
    "Nevíš, kde a jak se z vody dostaneš ven.",
    "Místní úřady, plavčík nebo průvodce vstup do vody zakázali.",
  ],
  worksTitle: "Když tě chytí proud (postup NOAA)",
  works: [
    "Zachovej klid. Zpětný proud tě nestáhne pod hladinu, odnáší tě od břehu.",
    "Neplav proti proudu přímo ke břehu, jen se vyčerpáš.",
    "Plav podél břehu, dokud z proudu nevyplaveš.",
    "Až proud povolí, plav šikmo od proudu ke břehu.",
    "Když na to nemáš síly, lež na hladině, otoč se čelem ke břehu, mávej a volej o pomoc. Parťák na břehu volá tísňovou linku – záchranná služba v Egyptě má podle GOV.UK číslo 123.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Co je při šnorchlování největší riziko?",
      a: "Podle DAN je hlavním rizikem šnorchlařů utonutí. Mezi příčiny patří náhlá zástava srdce, otok plic při ponoření, bezvědomí z nedostatku kyslíku po zanoření, vdechnutí vody, srážka s lodí a silný proud.",
    },
    {
      q: "Jsou celoobličejové masky nebezpečné?",
      a: "Není to doloženo. Havajské úřady uvádějí, že zatím nemají dost důkazů o přímém zvýšení rizika a vliv masek dál zkoumají. Pokud masku používáš, dýchej pomalu nosem a při bolesti nebo točení hlavy ji hned sundej.",
    },
    {
      q: "Musím umět plavat, když mám vestu?",
      a: "Vesta pomáhá, ale nenahradí plavání. Havajská služba Ocean Safety doporučuje, aby šnorchlař byl zkušený plavec v moři. Začátečníci by podle DAN neměli šnorchlovat na odlehlých a liduprázdných místech.",
    },
    {
      q: "Jak se dostat ze zpětného proudu?",
      a: "Podle NOAA zachovej klid, neplav proti proudu přímo ke břehu, plav podél břehu, dokud z proudu nevyplaveš, a pak šikmo ke břehu. Když nemůžeš, lež na hladině čelem ke břehu a mávej o pomoc.",
    },
    {
      q: "Hrozí při šnorchlování v Egyptě útok žraloka?",
      a: "Útoky jsou podle britského ministerstva zahraničí vzácné, ale v oblasti Rudého moře se staly. Mnohem běžnější rizika jsou proud, únava, lodě a zvířata na útesu. Sleduj pokyny místních úřadů a průvodce.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Krizové situace, chování žraloků, vybavení, kontrolní seznam a první kroky po incidentu – v jednom PDF. Ulož si ji do mobilu před cestou k moři.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "Respect the Locals: 10 pravidel pod vodou i na cestách", url: "/respect-the-locals-etika-potapeni" },
    { label: "Kousnutí žralokem: první pomoc v 8 krocích", url: "/prvni-pomoc-kousnuti-zralokem" },
    { label: "Šnorchlování v Egyptě: co si zabalit (checklist zdarma)", url: "/egypt" },
    { label: "Na co v Egyptě šlapeš – 7 nebezpečných zvířat u pláže", url: "/nebezpecna-morska-zvirata-egypt" },
    { label: "Žraloci v Rudém moři: 8 druhů, které můžeš potkat", url: "/zraloci-v-rudem-mori" },
    { label: "Žraloci v Egyptě – jak velké je riziko a jak se chovat", url: "/zraloci-v-egypte" },
    { label: "Co dělat, když potkáš žraloka – krok za krokem", url: "/co-delat-kdyz-potkas-zraloka" },
  ],
  shareText: "Šnorchlování v Rudém moři bezpečně 🤿 9 pravidel, která tě vrátí domů – pošli tomu, kdo letí do Egypta",
  sourcesTitle: "Odborné zdroje",
  sources: SOURCES_CS,
  disclaimer: "Obecná informace. Nenahrazuje výcvik, kurz první pomoci, lékaře ani pokyny plavčíků a místních autorit.",
};

export const snorchlovaniEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/red-sea-snorkeling-safety",
  altUrl: "/snorchlovani-rude-more",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Egypt · Red Sea",
  title: "Safe snorkeling in the Red Sea: 9 rules",
  lead: "Snorkeling looks like the safest thing you can do at the beach. But according to Divers Alert Network (DAN), the major risk for snorkelers is drowning – not sharks. Here are 9 rules based on DAN, Hawaii Ocean Safety and NOAA that let you enjoy Egypt's reefs and come home safe.",
  datePublished: "2026-12-07",
  steps: [
    {
      title: "Be a real swimmer, not just an okay one",
      text: "Hawaii Ocean Safety says snorkelers should be experienced ocean swimmers familiar with waves and currents. DAN adds that most snorkelers don't get proper training because snorkeling is considered harmless. Not confident in the water? Use a flotation device made for snorkeling and start at a beach where you can stand on sand.",
    },
    {
      title: "Never alone",
      text: "Always snorkel with a buddy. The British Sub-Aqua Club (BSAC) recommends a minimum party of three: a buddy pair in the water watching each other, plus a lookout on shore. When you duck-dive, follow 'one up, one down' – never both underwater at the same time.",
    },
    {
      title: "Check conditions before you jump in",
      text: "DAN advises always asking about local water conditions and hidden hazards. Hawaii Ocean Safety lists high surf, strong winds and strong currents as bad conditions for snorkeling. Ask the dive centre, jetty staff or lifeguard where the current runs and where to exit. Mornings are usually best, according to Hawaii Ocean Safety, and dawn, dusk and murky water should be avoided. NOAA's rule applies: if in doubt, don't go out.",
    },
    {
      title: "Save your energy",
      text: "Float on the surface and kick only when you need to. DAN notes that exertion significantly reduces anyone's breath-holding capacity. A Hawaiian study of snorkel drownings (Foti et al., 2022) describes survivors with shortness of breath, progressive fatigue and weakness, often after extraordinary effort. Swim slowly and don't chase every fish.",
    },
    {
      title: "Warning signs: get out now",
      text: "Shortness of breath, unusual fatigue, weakness, dizziness, confusion or a headache all mean one thing: remove your snorkel, signal your buddy and get out of the water. DAN says sudden cardiac arrest and immersion pulmonary edema are more likely in older people and in people with high blood pressure or heart disease. If that's you, talk to your doctor before the trip.",
    },
    {
      title: "Don't hyperventilate before a duck-dive",
      text: "Rapid deep breathing before a breath-hold dive raises the risk of hypoxic blackout. DAN says snorkelers should not practise hyperventilation and should limit it to one or at most two deep breaths before submersion. A healthy young person can typically hold their breath for one to two minutes resting on the surface, says DAN – much less when working hard.",
    },
    {
      title: "Full-face masks: be careful",
      text: "It is not proven that full-face masks increase drowning risk. Hawaii Ocean Safety says there is not enough evidence yet and authorities are still studying it. Their advice: breathe only through your nose with slow, calm breaths. Don't use a mask or snorkel you find uncomfortable to breathe through on land or can't remove quickly. If you get dizzy or a headache, take it off at once.",
    },
    {
      title: "Watch out for boats and pick good operators",
      text: "DAN advises staying within marked protected areas and watching the boat traffic around you. For Red Sea boat trips, the UK Foreign Office says safety standards of operators vary considerably. Book through a reputable operator, ask for a safety briefing and make sure your insurance covers sea rescue – according to GOV.UK, Egyptian authorities only start rescue operations when payment is guaranteed.",
    },
    {
      title: "Respect the Locals: touch nothing",
      text: "Look, but don't touch corals or marine life, and never stand on the reef. It protects the reef and you – reefs are home to sea urchins, fire coral and lionfish. Sharks are rarely the issue: attacks are rare, says GOV.UK, but there have been attacks on tourists in the Red Sea region. Follow updates from local authorities and your guide.",
    },
  ],
  signsTitle: "When to stay out of the water",
  signs: [
    "Strong wind, waves or a visible strong current.",
    "You're alone and nobody on shore knows you're in the water.",
    "Dawn, dusk, darkness or murky water.",
    "You're tired, have a cold or feel unwell.",
    "You don't know where and how to get out.",
    "Local authorities, a lifeguard or your guide have closed the water.",
  ],
  worksTitle: "Caught in a rip current (NOAA steps)",
  works: [
    "Relax. Rip currents don't pull you under – they pull you away from shore.",
    "Don't swim against the current straight back to shore; it only uses up your energy.",
    "Swim along the shoreline until you escape the current's pull.",
    "Once free, swim at an angle away from the current toward shore.",
    "If you can't reach shore, float, face the shore and wave and call for help. Your shore buddy calls emergency services – the ambulance number in Egypt is 123, per GOV.UK.",
  ],
  faqTitle: "FAQ",
  faq: [
    {
      q: "What is the biggest risk when snorkeling?",
      a: "According to DAN, the major risk for snorkelers is drowning. Causes include sudden cardiac arrest, immersion pulmonary edema, hypoxic blackout, water inhalation, being struck by a boat and strong water movement.",
    },
    {
      q: "Are full-face snorkel masks dangerous?",
      a: "It is not proven. Hawaii's authorities say there is currently not enough evidence of a direct increase in risk and they are still studying it. If you use one, breathe slowly through your nose and remove it at once if you get dizzy or a headache.",
    },
    {
      q: "Do I need to swim well if I wear a vest?",
      a: "A vest helps but doesn't replace swimming skills. Hawaii Ocean Safety recommends that snorkelers be experienced ocean swimmers, and DAN says novice snorkelers should not swim in remote, unpopulated areas.",
    },
    {
      q: "How do I escape a rip current?",
      a: "NOAA says: relax, don't swim straight back to shore against it, swim along the shoreline until you're out of the pull, then angle back to shore. If you can't, float facing the shore and wave for help.",
    },
    {
      q: "Is a shark attack a risk when snorkeling in Egypt?",
      a: "According to the UK Foreign Office, attacks are rare but there have been attacks on tourists in the Red Sea region. Currents, fatigue, boats and reef animals are far more common risks. Follow local authorities and your guide.",
    },
  ],
  guideTitle: "Get the free Prevention guide",
  guideText: "Emergency situations, shark behaviour, gear, a checklist and first steps after an incident – in one PDF (Czech). Save it to your phone before your trip.",
  guideCta: "Download the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "Respect the Locals: 10 rules for ethical diving and travel", url: "/en/respect-the-locals-diving-ethics" },
    { label: "Shark bite first aid: 8 steps", url: "/en/shark-bite-first-aid" },
    { label: "Dangerous marine animals on Egypt's beaches – what you step on", url: "/en/dangerous-marine-animals-egypt" },
    { label: "What to do if you see a shark – step by step", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "Sharks of the Red Sea: 8 species you may meet", url: "/en/red-sea-sharks" },
    { label: "9 shark myths people still believe", url: "/en/shark-myths" },
    { label: "Snorkeling in Egypt: packing checklist (Czech)", url: "/egypt" },
  ],
  shareText: "Safe snorkeling in the Red Sea 🤿 9 rules that get you home – send it to a friend flying to Egypt",
  sourcesTitle: "Sources",
  sources: SOURCES_EN,
  disclaimer: "General information. Not a substitute for training, a first-aid course, a doctor or instructions from lifeguards and local authorities.",
};
