import type { StepContent } from "../components/StepArticle";

// Článek „První kroky po kousnutí žralokem“ (CZ/EN). Zdroje otevřené a ověřené 21. 12. 2026:
// Resuscitation Council UK 2025 (vychází z ERC 2025), St John Ambulance Victoria 2026, DAN (blog 2021, Alert Diver 2010),
// VFA Victoria, Taylor & Lamond 2021 (abstrakt), Ocean Fit (popis místa stlačení), StatPearls 2026, Unger a kol. 2014,
// Florida Museum / ISAF 2025, GOV.UK a Smartraveller (Egypt), Surfing NSW (obsah sady).
// POZOR: DAN 2010 radí škrtidlo každých 10–15 minut povolit; RCUK 2025 a St John to výslovně zakazují. Držíme se novějších.
// Nic nepřidávat bez ověření.

const sources = (cs: boolean) => [
  { name: cs ? "Resuscitation Council UK (2025): First aid guidelines – život ohrožující krvácení, podchlazení" : "Resuscitation Council UK (2025): First aid guidelines – life-threatening bleeding, hypothermia", url: "https://www.resus.org.uk/library/2025-resuscitation-guidelines/first-aid-guidelines" },
  { name: cs ? "St John Ambulance Victoria (2026): Silné krvácení a použití škrtidla" : "St John Ambulance Victoria (2026): First aid for severe bleeding – tourniquets", url: "https://www.stjohnvic.com.au/news/first-aid-for-severe-bleeding-how-tourniquets-can-save-a-life/" },
  { name: cs ? "Divers Alert Network: Prevence a ošetření kousnutí mořskými živočichy" : "Divers Alert Network: Prevention & treatment of marine bites", url: "https://dan.org/safety-prevention/diver-safety/divers-blog/well-this-bites-prevention-treatment-of-marine-bites/" },
  { name: "Divers Alert Network, Alert Diver: Bites & Attacks", url: "https://dan.org/alert-diver/article/bites-attacks/" },
  { name: cs ? "Victorian Fisheries Authority: Co dělat při útoku žraloka" : "Victorian Fisheries Authority: What to do if you're attacked by a shark", url: "https://vfa.vic.gov.au/education/shark-smart/first-aid-and-treatment" },
  { name: cs ? "Taylor & Lamond (2021): studie SHARC – stlačení třísla vs. škrtidlo z leashe (Emergency Medicine Australasia)" : "Taylor & Lamond (2021): SHARC study – groin compression vs. leg-rope tourniquet (Emergency Medicine Australasia)", url: "https://openresearch-repository.anu.edu.au/items/b59ad327-d3c5-4ca9-bcb6-de12ff15bea9" },
  { name: cs ? "Ocean Fit: První pomoc při kousnutí žralokem pro plavce" : "Ocean Fit: Shark bite first aid for ocean swimmers", url: "https://oceanfit.com.au/education/shark-bite-first-aid-for-ocean-swimmers/" },
  { name: "StatPearls (2026): Shark Trauma", url: "https://www.statpearls.com/point-of-care/31581" },
  { name: cs ? "Unger a kol. (2014): Bakterie v tlamě žraloků Carcharhinus limbatus (PLoS ONE)" : "Unger et al. (2014): Bacteria in the mouths of blacktip sharks (PLoS ONE)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4128751" },
  { name: cs ? "Florida Museum / ISAF: Přehled kousnutí za rok 2025" : "Florida Museum / ISAF: 2025 worldwide summary", url: "https://www.floridamuseum.ufl.edu/shark-attacks/yearly-worldwide-summary/" },
  { name: cs ? "GOV.UK: Egypt – tísňová čísla" : "GOV.UK: Egypt – getting help", url: "https://www.gov.uk/foreign-travel-advice/egypt/getting-help" },
  { name: cs ? "Smartraveller (Austrálie): Egypt – zdravotní péče a platby" : "Smartraveller (Australia): Egypt – medical care and costs", url: "https://www.smartraveller.gov.au/destinations/africa/egypt" },
  { name: cs ? "Surfing NSW: Co obsahuje plážová sada Shark Bite Kit" : "Surfing NSW: What's in a shark bite kit", url: "https://surfingnsw.com.au/?p=243888" },
];

export const kousnutiCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/prvni-pomoc-kousnuti-zralokem",
  altUrl: "/en/shark-bite-first-aid",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Bezpečně u moře",
  title: "Kousnutí žralokem: první pomoc v 8 krocích",
  lead: "Děje se to teď? Volej záchranku (EU 112, Egypt 123) a tlač na ránu vší silou. Kousnutí žralokem je vzácné: Florida Museum potvrdilo za rok 2025 na celém světě 65 nevyprovokovaných případů, z toho 9 smrtelných. Když se ale stane, rozhoduje rychlé zastavení krvácení. Stejný postup pomůže i u jiných silně krvácejících ran.",
  datePublished: "2026-12-21",
  steps: [
    {
      title: "Dostaň zraněného z vody",
      text: "Co nejrychleji a co nejklidněji na břeh nebo na loď. Pokud to jde, tlačte na ránu už cestou – australský úřad VFA radí začít krvácení stavět ještě ve vodě. Mysli i na sebe: nevrhej se do vody sám, zavolej si lidi a plavčíka na pomoc.",
    },
    {
      title: "Zavolej záchranku",
      text: "V Česku, na Slovensku a v celé EU 112, v Egyptě 123. Jeden volá, druhý tlačí na ránu. Jsi sám? Zapni hlasitý odposlech, ať máš volné ruce. Řekni, kde přesně jste, že jde o silné krvácení a kolik je zraněných.",
    },
    {
      title: "Tlač na ránu, silně a bez přestávky",
      text: "Přímý tlak je první a nejdůležitější krok. Použij obvaz, ručník nebo tričko a tlač rukama přímo na místo, odkud krev teče. Máš-li rukavice, vezmi si je. DAN radí tlak nejméně 10 minut nepovolovat kvůli kontrole rány. Když látka prosákne, přidej další vrstvu navrch a tlač dál.",
    },
    {
      title: "Ruka nebo noha dál silně krvácí? Škrtidlo",
      text: "Patří jen na končetinu, 5–7 cm nad ránu (blíž k trupu), nikdy přes kloub. Dej ho na holou kůži, ne přes neopren. Utahuj, dokud krvácení neustane – bude to hodně bolet a to je normální. Zapiš přesný čas nasazení. Když to nestačí, přidej druhé škrtidlo nad první. Nepovoluj ho: sundat ho má až zdravotník. Nasazení si nacvič na kurzu první pomoci.",
    },
    {
      title: "Nemáš škrtidlo a krvácí noha? Zatlač do třísla",
      text: "Australští lékaři Taylor a Lamond (2021) změřili, že silné stlačení třísla snížilo průtok krve v tepně nohy v průměru o 89,7 %, škrtidlo z leashe od surfu jen o 43,8 %. Místo je zhruba v půlce mezi kyčlí a rozkrokem. Tlač pěstí celou vahou. Pozor: měřilo se na zdravých dobrovolnících, ne na skutečných zraněních.",
    },
    {
      title: "Polož ho a udrž v teple",
      text: "Zraněný má ležet a co nejméně se hýbat, na břehu ho zbytečně nepřenášej. Mokré věci sundej, pokud tím nepřerušíš tlak na ránu, a přikryj ho suchým ručníkem, bundou nebo izotermickou fólií. Izoluj ho i od země a schovej před větrem.",
    },
    {
      title: "Hlídej dech a vědomí",
      text: "Mluv s ním a sleduj, jestli reaguje a normálně dýchá. Když přestane reagovat a nedýchá normálně, řekni to hned dispečerovi a podle jeho pokynů začni s resuscitací. Tlak na ránu ať mezitím drží někdo další.",
    },
    {
      title: "Do nemocnice, i s malou ránou",
      text: "Každé kousnutí má vidět lékař. Podle DAN mají kousnutí vysoké riziko infekce a v ráně mohou zůstat úlomky zubů, proto se dělá zobrazovací vyšetření (StatPearls). V tlamě žraloků druhu Carcharhinus limbatus našli vědci nejčastěji bakterie rodu Vibrio (Unger a kol., 2014). Lékař rozhodne o antibiotikách a zkontroluje očkování proti tetanu.",
    },
  ],
  signsTitle: "Čemu se vyhnout",
  signs: [
    "Nezvedej ruce z rány, abys ji zkontroloval. Tlak se tím přeruší.",
    "Nepovoluj škrtidlo. Starší návody radí ho každých 10–15 minut uvolnit, ale Resuscitation Council UK (2025) i St John Ambulance říkají jasně: nech ho být, povolí ho zdravotník.",
    "Nevyplachuj silně krvácející ránu na pláži. Nejdřív zastav krvácení. Čistou vodou se vyplachují malé rány a i s nimi k lékaři.",
    "Nedávej žádné léky, pokud ti to neřekne lékař (DAN).",
    "Nenatáčej. Pošli lidi pro lékárničku, pro plavčíka a naproti sanitce.",
  ],
  worksTitle: "Co mít s sebou na lodi a u moře",
  works: [
    "Pro inspiraci: plážové sady Shark Bite Kit v australském Novém Jižním Walesu obsahují dvě škrtidla, tlakové obinadlo, dva obvazy, izotermickou fólii, rukavice a píšťalku.",
    "Škrtidlo kup zdravotnické a nauč se ho používat dřív, než ho budeš potřebovat. Improvizované z popruhu nebo leashe je až nouzovka.",
    "Před výjezdem se zeptej posádky, kde je lékárnička, kyslík a vysílačka a kdo umí první pomoc.",
    "Ulož si čísla: EU 112, Egypt 123 (záchranka). V hotelu si zjisti i kontakt na lékaře.",
    "Měj cestovní pojištění, které kryje potápění i převoz. V Egyptě po tobě mohou chtít platbu ještě před ošetřením (Smartraveller).",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Co udělat jako první, když někoho kousne žralok?",
      a: "Dostat ho z vody, zavolat záchranku (EU 112, Egypt 123) a silně tlačit přímo na ránu. Když ruka nebo noha i přes tlak silně krvácí, nasadit škrtidlo 5–7 cm nad ránu, mimo kloub.",
    },
    {
      q: "Může škrtidlo ublížit?",
      a: "Ano, dlouhé zaškrcení může poškodit tkáně, proto patří jen na krvácení, které tlak nezastaví, a proto se zapisuje čas. Když ale člověk hrozí vykrvácením, má zastavení krvácení přednost. Škrtidlo pak nech na místě, dokud ho nepřevezme zdravotník.",
    },
    {
      q: "Stačí na škrtidlo pásek nebo leash?",
      a: "Je to nouzové řešení, zdroje se v něm liší. St John Ambulance doporučuje jen zdravotnické škrtidlo, DAN improvizaci připouští. Ve studii Taylora a Lamonda leash snížil průtok krve v průměru jen o 43,8 %. Když nemáš jistotu, tlač dál na ránu.",
    },
    {
      q: "Musím k lékaři i s malým kousnutím?",
      a: "Ano. DAN uvádí, že všechna kousnutí mají vysoké riziko infekce a má je vidět lékař. Podle StatPearls se preventivní antibiotika podávají i u malých zranění. O léčbě rozhoduje lékař.",
    },
    {
      q: "Přiláká krev ve vodě další žraloky?",
      a: "Že by žralok ucítil kapku krve na kilometry, je mýtus. Vodu ale opusť hned, hlavně kvůli krvácení: na břehu nebo na lodi se dá zastavit mnohem líp.",
    },
    {
      q: "Jak kousnutí předejít?",
      a: "Nejlepší první pomoc je ta, kterou nepotřebuješ. Plav s parťákem, vyhni se kalné vodě, soumraku a místům, kde se loví ryby, a respektuj zákazy. Celý postup najdeš v článku Co dělat, když potkáš žraloka.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Chování žraloků, krizové situace, vybavení a kontrolní seznam v jednom PDF. Ulož si ji do mobilu, ať ji máš u moře i bez signálu.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "Respect the Locals: 10 pravidel pod vodou i na cestách", url: "/respect-the-locals-etika-potapeni" },
    { label: "Šnorchlování v Egyptě: co si zabalit (checklist zdarma)", url: "/egypt" },
    { label: "Co dělat, když potkáš žraloka – krok za krokem", url: "/co-delat-kdyz-potkas-zraloka" },
    { label: "Na co v Egyptě šlapeš: 7 nebezpečných zvířat a první pomoc", url: "/nebezpecna-morska-zvirata-egypt" },
    { label: "Žraloci v Egyptě – jak velké je riziko", url: "/zraloci-v-egypte" },
    { label: "Šnorchlování v Rudém moři bezpečně: 9 pravidel", url: "/snorchlovani-rude-more" },
  ],
  shareText: "První pomoc při kousnutí žralokem v 8 krocích 🦈 Ulož si to a pošli parťákovi, se kterým jezdíš k moři",
  sourcesTitle: "Odborné zdroje",
  sources: sources(true),
  disclaimer: "Obecná informace. Nenahrazuje výcvik, kurz první pomoci, pokyny záchranné služby ani lékaře. V nouzi vždy volej tísňovou linku.",
};

export const kousnutiEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/shark-bite-first-aid",
  altUrl: "/prvni-pomoc-kousnuti-zralokem",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Safe at sea",
  title: "Shark bite first aid: 8 steps",
  lead: "Is it happening right now? Call an ambulance (EU 112, Egypt 123) and press on the wound as hard as you can. Shark bites are rare: the Florida Museum confirmed 65 unprovoked bites worldwide in 2025, nine of them fatal. But when one happens, stopping the bleeding fast is what matters. The same steps help with other heavily bleeding wounds.",
  datePublished: "2026-12-21",
  steps: [
    {
      title: "Get the person out of the water",
      text: "Move to shore or the boat as quickly and calmly as you can. If possible, press on the wound on the way – Australia's Victorian Fisheries Authority advises starting to control bleeding before you leave the water. Think of your own safety too: don't rush in alone, call other people and the lifeguard.",
    },
    {
      title: "Call an ambulance",
      text: "112 across the EU, 123 in Egypt. One person calls, another presses on the wound. On your own? Use speakerphone to keep your hands free. Say exactly where you are, that there is severe bleeding, and how many people are hurt.",
    },
    {
      title: "Press on the wound, hard and without a break",
      text: "Direct pressure is the first and most important step. Use a dressing, towel or T-shirt and press with your hands right where the blood is coming from. Wear gloves if you have them. DAN advises not releasing pressure to check the wound for at least 10 minutes. If the cloth soaks through, add another layer on top and keep pressing.",
    },
    {
      title: "Arm or leg still bleeding heavily? Use a tourniquet",
      text: "Limbs only, 5–7 cm above the wound (closer to the body), never over a joint. Put it on bare skin, not over a wetsuit. Tighten until the bleeding stops – it will hurt a lot, and that is normal. Write down the exact time. If that isn't enough, add a second tourniquet above the first. Don't loosen it: only a health professional should remove it. Practise on a first aid course.",
    },
    {
      title: "No tourniquet and the leg is bleeding? Press into the groin",
      text: "Australian doctors Taylor and Lamond (2021) measured that firm groin compression cut blood flow in the leg artery by 89.7% on average, versus 43.8% for a surfboard leg-rope tourniquet. The spot is roughly halfway between the hip and the crotch. Push with your fist and your full weight. Note: this was measured on healthy volunteers, not on real injuries.",
    },
    {
      title: "Lay them down and keep them warm",
      text: "The person should lie down and move as little as possible; once ashore, don't carry them around unnecessarily. Take off wet clothing if you can do it without interrupting pressure, and cover them with a dry towel, jacket or foil blanket. Insulate them from the ground and shelter them from the wind.",
    },
    {
      title: "Watch breathing and responsiveness",
      text: "Keep talking to them and check that they respond and breathe normally. If they stop responding and aren't breathing normally, tell the call handler at once and start CPR as instructed. Have someone else keep pressure on the wound.",
    },
    {
      title: "Go to hospital, even with a small wound",
      text: "Every bite should be seen by a doctor. DAN says all bites carry a high potential for infection, and tooth fragments can stay in the wound, so imaging is recommended (StatPearls). In the mouths of blacktip sharks, scientists most often found Vibrio bacteria (Unger et al., 2014). The doctor decides on antibiotics and checks your tetanus vaccination.",
    },
  ],
  signsTitle: "What to avoid",
  signs: [
    "Don't lift your hands to check the wound. It interrupts the pressure.",
    "Don't loosen a tourniquet. Older guides say to release it every 10–15 minutes, but Resuscitation Council UK (2025) and St John Ambulance are clear: leave it for a health professional.",
    "Don't rinse a heavily bleeding wound on the beach. Stop the bleeding first. Clean water is for small wounds, and those need a doctor too.",
    "Don't give any medication unless a doctor tells you to (DAN).",
    "Don't film. Send people for the first aid kit, the lifeguard and to meet the ambulance.",
  ],
  worksTitle: "What to have on the boat and at the beach",
  works: [
    "For inspiration: public shark bite kits in New South Wales, Australia, contain two tourniquets, a compression bandage, two dressings, a foil blanket, gloves and a whistle.",
    "Buy a medical tourniquet and learn to use it before you need it. One improvised from a strap or leg rope is a last resort.",
    "Before departure, ask the crew where the first aid kit, oxygen and radio are and who is trained in first aid.",
    "Save the numbers: EU 112, Egypt 123 (ambulance). At a hotel, get the doctor's contact too.",
    "Have travel insurance that covers diving and evacuation. In Egypt you may be asked to pay before you're treated (Smartraveller).",
  ],
  faqTitle: "FAQ",
  faq: [
    {
      q: "What is the first thing to do if someone is bitten by a shark?",
      a: "Get them out of the water, call an ambulance (EU 112, Egypt 123) and press hard directly on the wound. If an arm or leg keeps bleeding heavily despite pressure, apply a tourniquet 5–7 cm above the wound, not over a joint.",
    },
    {
      q: "Can a tourniquet cause harm?",
      a: "Yes, prolonged use can damage tissue. That is why it is only for bleeding that pressure can't stop, and why you note the time. But when someone may bleed to death, stopping the bleeding comes first. Then leave the tourniquet in place until a health professional takes over.",
    },
    {
      q: "Can I use a belt or a leg rope as a tourniquet?",
      a: "It is a last resort and sources differ. St John Ambulance recommends only a commercial tourniquet; DAN accepts improvised ones. In Taylor and Lamond's study a leg rope reduced blood flow by only 43.8% on average. If you're unsure, keep pressing on the wound.",
    },
    {
      q: "Do I need a doctor for a small shark bite?",
      a: "Yes. DAN says all bites have a high potential for infection and should be evaluated by a doctor. According to StatPearls, preventive antibiotics are given even for minor injuries. Treatment is the doctor's decision.",
    },
    {
      q: "Will blood in the water attract more sharks?",
      a: "It is a myth that a shark smells a drop of blood from miles away. Still, leave the water at once, above all because of the bleeding: it is far easier to stop on shore or on a boat.",
    },
    {
      q: "How can I avoid a shark bite?",
      a: "The best first aid is the kind you never need. Swim with a buddy, avoid murky water, dusk and places where people fish, and respect closures. See our step-by-step guide on what to do if you see a shark.",
    },
  ],
  guideTitle: "Get the free Prevention guide",
  guideText: "Shark behaviour, emergencies, gear and a checklist in one PDF (Czech). Save it to your phone so you have it at sea without a signal.",
  guideCta: "Download the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "Respect the Locals: 10 rules for ethical diving and travel", url: "/en/respect-the-locals-diving-ethics" },
    { label: "What to do if you see a shark – step by step", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "Dangerous marine animals on Egypt's beaches", url: "/en/dangerous-marine-animals-egypt" },
    { label: "Safe snorkeling in the Red Sea: 9 rules", url: "/en/red-sea-snorkeling-safety" },
    { label: "Sharks of the Red Sea: 8 species you may meet", url: "/en/red-sea-sharks" },
    { label: "Snorkeling in Egypt: packing checklist (Czech)", url: "/egypt" },
  ],
  shareText: "Shark bite first aid in 8 steps 🦈 Save it and send it to your dive buddy",
  sourcesTitle: "Sources",
  sources: sources(false),
  disclaimer: "General information. Not a substitute for training, a first aid course, or instructions from emergency services or a doctor. In an emergency always call for help.",
};
