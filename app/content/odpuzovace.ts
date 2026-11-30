import type { StepContent } from "../components/StepArticle";

// Článek „Odpuzovače žraloků: co funguje a co ne“ (CZ). Fakta jen z otevřených zdrojů (28. 11. 2026):
// Flinders University (2018, 2022), Hakai Magazine (2018, o studii Huveneers a kol., PeerJ 2018), NSW SharkSmart.
// Žádné číslo nepřidávat bez ověření. Nikdy netvrdit, že odpuzovač zaručí ochranu.

const SOURCES_CS = [
  { name: "Huveneers a kol. (2018): Effectiveness of five personal shark-bite deterrents for surfers, PeerJ 6:e5554", url: "https://peerj.com/articles/5554/" },
  { name: "Flinders University – Seeking a ‘great’ shark deterrent (2018)", url: "https://news.flinders.edu.au/blog/2018/05/24/finding-a-great-shark-deterrent/" },
  { name: "Flinders University – New tests on shark deterrents (2022)", url: "https://news.flinders.edu.au/blog/2022/11/20/new-tests-on-shark-deterrents/" },
  { name: "Hakai Magazine – Many Shark Repellents Don’t Work (2018)", url: "https://hakaimagazine.com/news/many-shark-repellents-dont-work/" },
  { name: "NSW SharkSmart – Personal deterrents", url: "https://www.sharksmart.nsw.gov.au/technology-trials-and-research/personal-deterrents" },
];

export const odpuzovaceCs: StepContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/odpuzovace-zraloku",
  altUrl: "/en/shark-repellents",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Sharky Paul · Žraloci · Bezpečnost",
  title: "Odpuzovače žraloků: co funguje a co ne",
  lead: "Magnetický náramek, elektrický odpuzovač, speciální vosk na prkno. Vědci z Flinders University v Austrálii otestovali pět osobních odpuzovačů na žralocích bílých v otevřeném moři. Měřitelně pomohl jen jeden. A ani ten nezaručí, že tě žralok nekousne.",
  datePublished: "2026-11-28",
  steps: [
    {
      title: "Jak test probíhal",
      text: "Tým Charlieho Huveneerse z Flinders University testoval odpuzovače u Neptunových ostrovů v jižní Austrálii. Na repliky surfových prken dali návnadu a sledovali, jak se k ní žraloci bílí chovají se zapnutým zařízením a bez něj. Podle univerzity zaznamenali víc než 1 400 interakcí od 44 různých žraloků bílých. Studie vyšla v roce 2018 v časopise PeerJ.",
    },
    {
      title: "Co se testovalo",
      text: "Pět výrobků, které si může koupit každý: elektrický odpuzovač Freedom+ Surf, elektrický Rpela, magnetický náramek Sharkbanz, magnetické lanko Sharkbanz a vosk na prkno Chillax.",
    },
    {
      title: "Co fungovalo: Freedom+ Surf",
      text: "Elektrický odpuzovač Freedom+ Surf snížil podíl případů, kdy žralok návnadu sebral, z 96 % na 40 %. Pomohl tedy výrazně, ale ne vždy. Výrobce část terénní práce finančně podpořil, podle univerzity ale na výsledky neměl vliv.",
    },
    {
      title: "Co nefungovalo: magnety a vosk",
      text: "Podle Hakai Magazine měly ostatní výrobky na chování žraloků bílých malý nebo žádný měřitelný vliv. Týká se to i obou výrobků Sharkbanz, které mají magnety přehltit smyslové orgány žraloka na elektrické pole. Výrobce vosku Chillax s metodou testu nesouhlasí.",
    },
    {
      title: "Velký odpuzovač na loď chrání jen kousek",
      text: "V roce 2022 tým otestoval elektrické zařízení Ocean Guardian BOAT01, které má chránit větší prostor kolem lodi. Ve 116 pokusech se 43 žraloky bílými snížilo podíl sebraných návnad nejvýš o 48 %. Žraloci se ale i se zapnutým zařízením drželi v průměru 2 až 3 metry od návnady. Podle autorů tak chrání jen okolí zhruba do 3 metrů. Studie vyšla v ICES Journal of Marine Science.",
    },
    {
      title: "Žádný odpuzovač nic nezaručí",
      text: "Žádný zdroj netvrdí, že by nějaký odpuzovač ochranu zaručil. Hakai Magazine cituje Sarah Waries: neexistuje odpuzovač, který zaručí, že žraloka nepotkáš. Huveneers varuje, že nepodložená tvrzení výrobců můžou dávat falešný pocit bezpečí. Nejlepší ochrana je pořád chování: kde a kdy jdeš do vody a co děláš, když žraloka uvidíš.",
    },
  ],
  signsTitle: "Rychlé shrnutí",
  signs: [
    "Testováno 5 osobních odpuzovačů na žralocích bílých (Huveneers a kol., PeerJ 2018).",
    "Freedom+ Surf: návnadu žraloci sebrali ve 40 % případů místo 96 %.",
    "Magnetický náramek a lanko Sharkbanz: malý nebo žádný měřitelný vliv.",
    "Vosk Chillax a odpuzovač Rpela: malý nebo žádný měřitelný vliv.",
    "Odpuzovač na loď (BOAT01): chrání zhruba do 3 metrů.",
    "Žádný odpuzovač nezaručí, že tě žralok nekousne.",
  ],
  worksTitle: "Mýty o odpuzovačích",
  works: [
    "„Magnetický náramek žraloky odežene.“ V testu Flinders University měly výrobky Sharkbanz malý nebo žádný měřitelný vliv.",
    "„S odpuzovačem se mi nic nestane.“ I nejlepší testovaný přístroj snížil podíl sebraných návnad na 40 %, ne na nulu.",
    "„Jedno zařízení ochrání celou loď nebo pláž.“ Odpuzovač BOAT01 chránil zhruba jen do 3 metrů.",
  ],
  faqTitle: "Časté otázky",
  faq: [
    {
      q: "Fungují odpuzovače žraloků?",
      a: "Některé částečně. V testu pěti osobních odpuzovačů měřitelně pomohl jen elektrický Freedom+ Surf. Ochranu nezaručí žádný.",
    },
    {
      q: "Funguje magnetický náramek Sharkbanz?",
      a: "V testu na žralocích bílých (Huveneers a kol., PeerJ 2018) měl náramek i lanko Sharkbanz malý nebo žádný měřitelný vliv.",
    },
    {
      q: "Jak moc pomáhá elektrický odpuzovač?",
      a: "Freedom+ Surf snížil podíl případů, kdy žralok sebral návnadu z prkna, z 96 % na 40 %.",
    },
    {
      q: "Potřebuju odpuzovač na dovolenou v Egyptě?",
      a: "Testy proběhly se žraloky bílými v Austrálii, ne v Rudém moři. Na šnorchlování a potápění u útesu je důležitější dodržovat pravidla a pokyny místního průvodce. Co dělat při setkání se žralokem, najdeš v příručce zdarma.",
    },
  ],
  guideTitle: "Celá příručka Prevence zdarma",
  guideText: "Chování žraloků, krizové situace, vybavení a kontrolní seznam před ponorem v jednom PDF. Ulož si ji před cestou k moři.",
  guideCta: "Stáhnout příručku zdarma",
  guideUrl: "/prirucka",
  relatedTitle: "Přečti si také",
  related: [
    { label: "Co dělat, když potkáš žraloka (krok za krokem)", url: "/co-delat-kdyz-potkas-zraloka" },
    { label: "9 mýtů o žralocích, kterým lidé věří", url: "/myty-o-zralocich" },
    { label: "Žraloci v Egyptě: jak velké je riziko", url: "/zraloci-v-egypte" },
    { label: "Žralok bílý: velikost, potrava, věk a ohrožení", url: "/zralok-bily" },
    { label: "Jak žralok vnímá svět: 6 smyslů", url: "/jak-zralok-vnima-svet" },
  ],
  shareText: "Fungují odpuzovače žraloků? Vědci otestovali 5 výrobků, měřitelně pomohl jeden 🦈",
  sourcesTitle: "Zdroje",
  sources: SOURCES_CS,
  disclaimer:
    "Obecné informace ze zdrojů uvedených níže, k listopadu 2026. Nejde o doporučení konkrétního výrobku. Testy proběhly se žraloky bílými v Austrálii, výsledky u jiných druhů se můžou lišit.",
};

// EN verze (29. 11. 2026). Fakta znovu ověřena na otevřených stránkách: PeerJ 5554, Flinders University 2018 a 2022.
// Tvrzení jen z Hakai Magazine (citát S. Waries, nesouhlas výrobce vosku) v EN verzi záměrně nejsou.
const SOURCES_EN = [
  { name: "Huveneers et al. (2018): Effectiveness of five personal shark-bite deterrents for surfers, PeerJ 6:e5554", url: "https://peerj.com/articles/5554/" },
  { name: "Flinders University – Seeking a ‘great’ shark deterrent (2018)", url: "https://news.flinders.edu.au/blog/2018/05/24/finding-a-great-shark-deterrent/" },
  { name: "Flinders University – New tests on shark deterrents (2022)", url: "https://news.flinders.edu.au/blog/2022/11/20/new-tests-on-shark-deterrents/" },
  { name: "NSW SharkSmart – Personal deterrents", url: "https://www.sharksmart.nsw.gov.au/technology-trials-and-research/personal-deterrents" },
];

export const odpuzovaceEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/shark-repellents",
  altUrl: "/odpuzovace-zraloku",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Sharks · Safety",
  title: "Shark Repellents: What Works and What Doesn't",
  lead: "A magnetic bracelet, an electric deterrent, a special surf wax. Scientists at Flinders University in Australia tested five personal shark deterrents on white sharks in the open sea. Only one made a measurable difference, and even that one does not guarantee a shark won't bite.",
  datePublished: "2026-11-29",
  steps: [
    {
      title: "How the test worked",
      text: "Charlie Huveneers' team at Flinders University ran the trials at the Neptune Islands in South Australia. They fixed bait to custom-built surfboard replicas and watched how white sharks behaved with each device switched on and without one. According to the study, 44 different white sharks interacted with the bait, making a total of 1,413 passes. The results were published in PeerJ in 2018.",
    },
    {
      title: "What was tested",
      text: "Five products anyone can buy: the Freedom+ Surf electric deterrent, the Rpela electric deterrent, the SharkBanz magnetic bracelet, the SharkBanz magnetic surf leash and Chillax Wax for surfboards.",
    },
    {
      title: "What worked: Freedom+ Surf",
      text: "The Freedom+ Surf electric deterrent reduced the percentage of bait taken from 96% (relative to the control board) to 40%. A big improvement, but not complete protection. The manufacturer provided some financial support for the fieldwork but, according to the university, had no opportunity to influence the study or its conclusions.",
    },
    {
      title: "What didn't: magnets and wax",
      text: "According to the study, the other deterrents had limited or no measurable effect on white shark behaviour. That includes both SharkBanz products, which use magnets, as well as the Rpela and Chillax Wax.",
    },
    {
      title: "A boat deterrent covers only a small area",
      text: "In 2022 the team tested the Ocean Guardian BOAT01, an electric device meant to protect the water around a boat. In 116 trials with 43 white sharks it reduced the proportion of baits taken by up to 48%. Even with the device on, sharks came on average within 2 to 3 metres of the bait, so the researchers say it can only protect an area within roughly 3 metres. The study was published in the ICES Journal of Marine Science.",
    },
    {
      title: "No repellent guarantees safety",
      text: "None of the sources claim any deterrent guarantees protection. The 2018 study warns that products without independent testing can give users a false sense of security. The best protection is still behaviour: where and when you go into the water, and what you do if you see a shark.",
    },
  ],
  signsTitle: "Quick summary",
  signs: [
    "5 personal deterrents tested on white sharks (Huveneers et al., PeerJ 2018).",
    "Freedom+ Surf: bait taken in 40% of cases instead of 96%.",
    "SharkBanz bracelet and leash: limited or no measurable effect.",
    "Chillax Wax and Rpela: limited or no measurable effect.",
    "Boat deterrent (BOAT01): protects roughly within 3 metres.",
    "No deterrent guarantees a shark won't bite.",
  ],
  worksTitle: "Shark repellent myths",
  works: [
    "'A magnetic bracelet keeps sharks away.' In the Flinders University test, the SharkBanz products had limited or no measurable effect.",
    "'With a deterrent nothing can happen to me.' Even the best device tested cut the bait taken to 40%, not to zero.",
    "'One device protects the whole boat or beach.' The BOAT01 deterrent protected only about 3 metres around it.",
  ],
  faqTitle: "Frequently asked questions",
  faq: [
    {
      q: "Do shark repellents work?",
      a: "Some work partly. Of five personal deterrents tested, only the Freedom+ Surf electric device had a measurable effect. None guarantees protection.",
    },
    {
      q: "Does the SharkBanz magnetic bracelet work?",
      a: "In the test on white sharks (Huveneers et al., PeerJ 2018), both the SharkBanz bracelet and leash had limited or no measurable effect.",
    },
    {
      q: "How much does an electric shark deterrent help?",
      a: "The Freedom+ Surf reduced the percentage of bait taken from a surfboard from 96% to 40%.",
    },
    {
      q: "Do I need a shark repellent for a holiday in Egypt?",
      a: "The tests were done with white sharks in Australia, not in the Red Sea. For snorkelling and diving on the reef, following the rules and your local guide matters more. What to do if you meet a shark is covered step by step on this site.",
    },
  ],
  guideTitle: "Free shark safety guide",
  guideText: "Shark behaviour, emergencies, equipment and a pre-dive checklist in one PDF (in Czech). Save it before your trip to the sea.",
  guideCta: "Get the free guide",
  guideUrl: "/prirucka",
  relatedTitle: "Also read",
  related: [
    { label: "What to do if you see a shark – step by step", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "9 shark myths people still believe", url: "/en/shark-myths" },
    { label: "Dangerous marine animals on Egypt's beaches", url: "/en/dangerous-marine-animals-egypt" },
    { label: "The biggest great white sharks ever recorded", url: "/en/biggest-great-white-sharks" },
    { label: "How sharks sense the world: 6 senses", url: "/en/how-sharks-sense-the-world" },
  ],
  shareText: "Do shark repellents work? Scientists tested 5 products and only one made a measurable difference 🦈",
  sourcesTitle: "Sources",
  sources: SOURCES_EN,
  disclaimer:
    "General information from the sources listed below, as of November 2026. Not a recommendation of any product. The tests were done with white sharks in Australia; results for other species may differ.",
};
