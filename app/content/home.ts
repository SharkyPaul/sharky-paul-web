import type { Lang } from "../components/site/nav";
import { typoDeep } from "./typo";

export type HomeContent = {
  lang: Lang;
  hero: {
    srTitle: string;
    claim: string;
    lead: string;
    ctaGuide: string;
    ctaGuideHref: string;
    ctaSecond: string;
    ctaSecondHref: string;
    imgAlt: string;
  };
  kickers: { story: string; sharks: string; exp: string; music: string; partners: string; coll: string };
  paths: { title: string; go: string; items: { kicker: string; title: string; href: string; img: string; w: number; h: number; pos: string; alt: string }[] };
  stats: { title: string; items: { n: string; t: string }[]; note: string };
  story: {
    title: string;
    lede: string;
    paras: string[];
    creds: string[];
    signoff: string;
    imgAlt: string;
    caption: string;
  };
  exp: {
    title: string;
    paras: string[];
    partnerLabel: string;
    partnerLogoAlt: string;
    partnerTitle: string;
    partnerText: string;
    partnerLink: string;
    imgAlt: string;
    caption: string;
  };
  sharks: {
    title: string;
    videoTitle: string;
    videoPlay: string;
    videoCaption: string;
    intro: string;
    guideTitle: string;
    guideText: string;
    guideMeta: string;
    guideCta: string;
    guideAlt: string;
    inApp: string;
    shareText: string;
    reads: { href: string; title: string; text: string; go: string }[];
  };
  music: {
    title: string;
    lede: string;
    paras: string[];
    sets: { time: string; text: string }[];
    lineupLabel: string;
    lineup: string;
    spotifyCta: string;
    trackCta: string;
    trackHref: string;
    bookingCta: string;
    imgAlt: string;
    imgAlt2: string;
    videos: { kicker: string; title: string; id: string }[];
  };
  coll: {
    title: string;
    intro: string;
    gear: { state: string; title: string; text: string; alt1: string; alt2: string };
    bomber: { state: string; title: string; text: string; cta: string; alt: string };
    cargoTitle: string;
    cargoText: string;
    cargo: { name: string; desc: string; state: string }[];
    cargoCta: string;
  };
  partners: {
    title: string;
    text: string;
    kit: string;
    kitPdf: string;
    booking: string;
    bookingHref: string;
    mediaKitHref: string;
    offer: { t: string; d: string }[];
    imgAlt: string;
  };
};

const csRaw: HomeContent = {
  lang: "cs",
  hero: {
    srTitle: "Sharky Paul – potápění, žraloci a oceán. ",
    claim: "Oceán bez mýtů. Žraloci bez strachu. Respekt k životu pod hladinou.",
    lead: "Jsem Pavel – potápěč, popularizátor žraloků a DJ. Ukazuju oceán takový, jaký opravdu je: bez mýtů, bez strachu a s respektem k těm, kdo v něm žijí.",
    ctaGuide: "Stáhnout příručku zdarma",
    ctaGuideHref: "/prirucka",
    ctaSecond: "Pro hotely a cestovky",
    ctaSecondHref: "#partneri",
    imgAlt: "Sharky Paul pod vodou s dugongem, Rudé moře",
  },
  kickers: { story: "Příběh", sharks: "Žraloci", exp: "Expedice", music: "Hudba", partners: "Spolupráce", coll: "Kolekce" },
  paths: {
    title: "Co tu najdeš",
    go: "Zjistit víc",
    items: [
      { kicker: "Žraloci", title: "Bez mýtů a bez strachu", href: "#prirucka", img: "/images/media/mask.jpg", w: 1600, h: 900, pos: "42% 50%", alt: "Sharky Paul pod vodou v potápěčské masce" },
      { kicker: "Expedice", title: "Rudé moře v malé skupině", href: "#expedice", img: "/images/media/turtle.jpg", w: 1079, h: 898, pos: "50% 60%", alt: "Sharky Paul pod vodou s mořskou želvou" },
      { kicker: "Hudba", title: "Afro Tribal Bounce", href: "#music", img: "/images/brand/dj-decks.webp", w: 900, h: 836, pos: "62% 50%", alt: "Sharky Paul za DJ pultem" },
      { kicker: "Spolupráce", title: "Pro hotely a cestovky", href: "#partneri", img: "/images/media/jetty.jpg", w: 1000, h: 1333, pos: "50% 40%", alt: "Sharky Paul na molu u moře" },
    ],
  },
  stats: {
    title: "Sharky Paul v číslech",
    items: [
      { n: "3,6 mil.", t: "zhlédnutí na TikToku celkem" },
      { n: "476 tis.", t: "zhlédnutí nejlepšího videa na TikToku" },
      { n: "96 %", t: "diváků na TikToku z Česka a Slovenska (12 měsíců)" },
      { n: "2010", t: "první ponor" },
    ],
    note: "Zdroj: TikTok Analytics, stav k 29. 10. 2026.",
  },
  story: {
    title: "Oceán není aquapark.",
    lede: "Je to jejich svět. My jsme tam jen hosté.",
    paras: [
      "Poprvé jsem se potápěl v létě 2010 na chorvatském ostrově Brač: vraky ve 28 metrech, jeskyně a první noční ponor. Od té doby končí každá moje dovolená v moři.",
      "Všechno změnila Marsa Alam v Egyptě. Můj první žralok, žralok dlouhoploutvý. Žádné monstrum, ale klidné a zvědavé zvíře ve svém domově. Z toho setkání vznikl Sharky Paul.",
      "Dnes točím krátká videa, která nahrazují mýty o žralocích ověřenými fakty, a radím, jak si bezpečně užít dovolenou u Rudého moře. Píšu příručky zdarma, mluvím k hostům hotelů a dělám vlastní hudbu.",
      "Respect the Locals pro mě znamená respekt k mořským živočichům i k lidem, kteří u moře žijí.",
    ],
    creds: [
      "PADI Advanced Open Water Diver",
      "SDI Open Water Diver",
      "General Biology of The Great White Shark – Craig Anthony Ferreira (South African White Shark Research Institute)",
      "Kurz taktické první pomoci (THOR Tactical)",
      "Autor dvou příruček o oceánu",
    ],
    signoff: "Pavel",
    imgAlt: "Sharky Paul v neoprenu na lodi",
    caption: "Na moři",
  },
  exp: {
    title: "Expedice v malé skupině",
    paras: [
      "Žádná masová turistika. Na expedice beru malé skupiny lidí, kterým na moři záleží stejně jako mně.",
      "Ukážu ti moře svýma očima: kde hledat želvy a dugongy, jak se chovat u útesu a co dělat, když potkáš žraloka.",
    ],
    partnerLabel: "Náš partner pro expedice v Rudém moři",
    partnerLogoAlt: "Logo DiveZen Retreats",
    partnerTitle: "DiveZen Retreats a Hamada",
    partnerText:
      "Partnerem našich expedic v Rudém moři je DiveZen Retreats, společnost, kterou spoluzaložil PADI instruktor Hamada. Týden na jachtě u útesu Sataya, kde se dá plavat s divokými delfíny. U Hamady jsem dělal i kurz PADI Advanced Open Water.",
    partnerLink: "divezenretreats.com",
    imgAlt: "Sharky Paul pod vodou se dvěma želvami na písčitém dně",
    caption: "Karety obrovské u Abu Dabbab, Rudé moře",
  },
  sharks: {
    title: "Žraloci bez mýtů",
    videoTitle: "Megalodon dnes? AI vizualizace",
    videoPlay: "Pustit video",
    videoCaption: "AI vizualizace: jak by vypadal megalodon, kdyby žil dnes – a proč žít nemůže.",
    intro: "Strach ze žraloků většinou pramení z filmů. Fakta beru od Florida Museum (International Shark Attack File) a programu SharkSmart.",
    guideTitle: "Příručka Prevence",
    guideText:
      "Jak se chovat bezpečně v přítomnosti žraloků. Praktický průvodce pro potápěče, šnorchlaře a všechny, kdo jedou k moři: chování žraloků, krizové situace, vybavení, kontrolní seznam a mýty, které je dobré opravit.",
    guideMeta: "PDF, 9 stran A4, 7 MB",
    guideCta: "Stáhnout zdarma",
    guideAlt: "Obálka příručky Prevence – jak se chovat bezpečně v přítomnosti žraloků",
    inApp:
      "Jsi v aplikaci TikTok nebo Instagram? Ta často neumí stahovat soubory. Klepni na tři tečky vpravo nahoře, zvol Otevřít v prohlížeči a příručku stáhni tam.",
    shareText: "Příručka zdarma: Jak se chovat bezpečně v přítomnosti žraloků 🦈",
    reads: [
      {
        href: "/respect-the-locals-etika-potapeni",
        title: "Respect the Locals: 10 pravidel",
        text: "Nesahej, nekrmi, nic neodnášej. Jak být dobrý host pod vodou i na cestách, podle Green Fins a WWF. Novinka.",
        go: "Číst článek",
      },
      {
        href: "/prvni-pomoc-kousnuti-zralokem",
        title: "Kousnutí žralokem: první pomoc",
        text: "Tlak na ránu, škrtidlo, teplo, nemocnice. 8 kroků podle DAN a nových pokynů z roku 2025.",
        go: "Číst článek",
      },
      {
        href: "/zraloci-v-rudem-mori",
        title: "Žraloci v Rudém moři: 8 druhů",
        text: "Dlouhoploutví na Elphinstone, kladivouni na Daedalu, liškouni na vzdálených útesech. Kde, kdy a jak se k nim chovat.",
        go: "Číst článek",
      },
      {
        href: "/snorchlovani-rude-more",
        title: "Šnorchlování v Rudém moři bezpečně",
        text: "Největší riziko šnorchlařů nejsou žraloci, ale utonutí. 9 pravidel podle DAN a NOAA.",
        go: "Číst článek",
      },
      {
        href: "/proc-ocean-potrebuje-zraloky",
        title: "Proč oceán potřebuje žraloky",
        text: "Od roku 1970 ubylo 71 % oceánských žraloků a rejnoků. Co to znamená pro útes, na kterém šnorchluješ.",
        go: "Číst článek",
      },
      {
        href: "/jak-zralok-vnima-svet",
        title: "Jak žralok vnímá svět: 6 smyslů",
        text: "Ucítí kapku krve na kilometry? Ne. Sluch, čich, zrak a elektrorecepce bez mýtů.",
        go: "Číst článek",
      },
      {
        href: "/odpuzovace-zraloku",
        title: "Odpuzovače žraloků: co funguje",
        text: "Vědci otestovali 5 odpuzovačů na žralocích bílých. Měřitelně pomohl jen jeden.",
        go: "Číst článek",
      },
      {
        href: "/gronsky-zralok",
        title: "Grónský žralok: starší než USA",
        text: "Nejdéle žijící obratlovec: nejméně 272 let, roste pod 1 cm ročně.",
        go: "Číst článek",
      },
      {
        href: "/uss-indianapolis",
        title: "USS Indianapolis: 4 dny mezi žraloky",
        text: "Loď, která vezla bombu pro Hirošimu, a největší útok žraloků v historii.",
        go: "Číst článek",
      },
      {
        href: "/zraloci-v-egypte",
        title: "Žraloci v Egyptě",
        text: "Jak velké je riziko u Hurghady a Marsa Alamu a jak se chovat.",
        go: "Číst článek",
      },
      {
        href: "/nebezpecna-morska-zvirata-egypt",
        title: "Na co v Egyptě šlapeš",
        text: "7 nebezpečných zvířat u pláží Rudého moře a první pomoc.",
        go: "Číst článek",
      },
      {
        href: "/co-delat-kdyz-potkas-zraloka",
        title: "Co dělat, když potkáš žraloka",
        text: "Sedm kroků pro potápěče a šnorchlaře, krok za krokem.",
        go: "Číst postup",
      },
      {
        href: "/myty-o-zralocich",
        title: "9 mýtů o žralocích",
        text: "Čemu lidé věří a co o žralocích skutečně víme.",
        go: "Číst mýty",
      },
      {
        href: "/nejvetsi-bili-zraloci",
        title: "Největší bílí žraloci světa",
        text: "Deep Blue, rekord 6,1 m a proč 10metroví bílí žraloci nejsou doloženi.",
        go: "Číst článek",
      },
      {
        href: "/zralok-bily",
        title: "Žralok bílý",
        text: "Velikost, potrava, věk a ohrožení podle NOAA a National Geographic.",
        go: "Číst článek",
      },
      {
        href: "/zralok-obrovsky",
        title: "Žralok obrovský",
        text: "Druhý největší žralok světa žere jen plankton a lidem neublíží.",
        go: "Číst článek",
      },
      {
        href: "/zralok-tygri",
        title: "Žralok tygří",
        text: "Velikost, potrava a věk žraloka tygřího a jak často kouše lidi.",
        go: "Číst článek",
      },
      {
        href: "/zralok-megalodon",
        title: "Žralok megalodon",
        text: "Kdy žil, jak velký byl a proč nemůže žít v Mariánském příkopu.",
        go: "Číst článek",
      },
      {
        href: "/pirati-z-karibiku",
        title: "Piráti z Karibiku doopravdy",
        text: "Černovous, dvě pirátky, Morgan a potopené město Port Royal.",
        go: "Číst článek",
      },
      {
        href: "/aplikace",
        title: "Aplikace Sharky Paul",
        text: "Postup při setkání se žralokem a příručka i bez signálu na lodi.",
        go: "Otevřít aplikaci",
      },
    ],
  },
  music: {
    title: "Afro Tribal Bounce",
    lede: "Africké a kmenové rytmy propojené s moderní elektronickou hudbou.",
    paras: [
      "Za DJ pulty stojím od roku 1999, dřív pod jménem Kristian Calderon. Hrál jsem v top českých klubech a stojím za značkou akcí Pure Electra events. Od roku 2010 produkuju vlastní tracky v Ableton Live.",
      "Hudba nese stejnou myšlenku jako moje videa: respekt k oceánu a k jeho predátorům.",
    ],
    sets: [
      { time: "Den", text: "Sety u bazénu a na pláži, deep a chill Afro." },
      { time: "Západ slunce", text: "Sunset sessions na pláži nebo na střeše." },
      { time: "Noc", text: "Energický Afro Tribal Bounce pro večerní publikum." },
    ],
    lineupLabel: "Hrál jsem v line-upech s",
    lineup: "Nicky Romero, W&W, Nari & Milani a Get Far",
    spotifyCta: "Poslechnout na Spotify",
    trackCta: "Nuru ya Usiku na všech platformách",
    trackHref: "https://distrokid.com/hyperfollow/sharkypaul/nuru-ya-usiku",
    bookingCta: "Objednat DJ set",
    imgAlt: "Sharky Paul – portrét na modrém podmořském pozadí",
    imgAlt2: "Sharky Paul za DJ pultem",
    videos: [
      { kicker: "Nový videoklip", title: "Sharky Paul – I Am Africa (Official Video)", id: "zOxHobxVdp0" },
      { kicker: "Videoklip", title: "Sharky Paul – Nuru ya Usiku (Official Video)", id: "7ESkf49tGvs" },
    ],
  },
  coll: {
    title: "Kolekce",
    intro: "Oblečení, ve kterém se potápím a ve kterém chodím po přístavu. Vlastní design, malé série.",
    gear: {
      state: "Připravujeme",
      title: "Ocean Gear, Core Collection",
      text: "Pánský rashguard UPF 50+, plavky (board shorts), dámský jednodílný rashguard UPF 50+ a bikiny. Spuštění oznámím na TikToku a Instagramu.",
      alt1: "Sharky Paul Ocean Gear – pánský rashguard UPF 50+ s logem Respect the Locals",
      alt2: "Sharky Paul Ocean Gear Core Collection – rashguard, dámský jednodílný rashguard, plavky a bikiny",
    },
    bomber: {
      state: "Na zakázku, limitovaná edice",
      title: "Luxury Bomber, Captain of the Harbor",
      text: "Černý bomber s červenou prošívanou podšívkou a vyšívanými nášivkami. Na zádech Captain of the Harbor – legenda o obřím kladivounovi z Floridy, o kterém natočil díl i Shark Week.",
      cta: "Poptat bundu",
      alt: "Sharky Paul Luxury Bomber – limitovaná edice na zakázku s nášivkami Respect the Locals, Shark Educator a Captain of the Harbor",
    },
    cargoTitle: "Vzácný náklad",
    cargoText: "Těžko dostupné komodity přímo od zdroje – z Egypta, Bali, Madagaskaru a dalších míst, kam mě zavedou cesty. Limitované série, ruční výběr.",
    cargo: [
      { name: "Egyptské byliny", desc: "Sušené byliny a koření z oáz a trhů Horního Egypta.", state: "Skladem" },
      { name: "Jasmínový olej z Egypta", desc: "100% přírodní jasmínový olej a mentolové krystaly z egyptských trhů.", state: "Skladem" },
      { name: "Signature parfém", desc: "Oceánsko-orientální vůně podle vlastní receptury.", state: "Limitovaně" },
      { name: "E-book: Dovolená u moře bez průšvihu", desc: "Šnorchlování, žraloci, první pomoc u moře a respekt k útesu (70 stran, česky). 10 Kč z každého kusu jde na ochranu žraloků.", state: "Skladem" },
      { name: "Dřevo a nábytek z Bali", desc: "Ručně vyráběný nábytek a dekorace z tropického dřeva.", state: "Připravujeme" },
      { name: "Vanilka z Madagaskaru", desc: "Pravé vanilkové lusky přímo od pěstitelů.", state: "Připravujeme" },
      { name: "Šafrán z Maroka", desc: "Ruční sklizeň v malých šaržích z marockých polí.", state: "Připravujeme" },
    ],
    cargoCta: "Napsat o dostupnost",
  },
  partners: {
    title: "Pro hotely, cestovky a potápěčská centra",
    text: "Přivezu vašim hostům oceán: večer o žralocích, DJ set u bazénu a videa pro české a slovenské cestovatele.",
    kit: "Media kit",
    kitPdf: "Media kit v PDF",
    booking: "Booking",
    bookingHref: "/booking",
    mediaKitHref: "/kit",
    offer: [
      { t: "Přednáška pro hosty", d: "Žraloci bez mýtů, proudy a situace, které turisté u moře podceňují." },
      { t: "DJ sety", d: "Přes den chill Afro u bazénu, večer Afro Tribal Bounce." },
      { t: "Obsah pro vaše kanály", d: "Videa, živá vysílání a fotky z vašeho místa." },
    ],
    imgAlt: "Portrét Sharky Paula",
  },
};

export const cs: HomeContent = typoDeep(csRaw);

export const en: HomeContent = {
  lang: "en",
  hero: {
    srTitle: "Sharky Paul – diving, sharks and the ocean. ",
    claim: "The ocean without myths. Sharks without fear. Respect for life below the surface.",
    lead: "I’m Pavel – a diver, shark educator and DJ. I show the ocean as it really is: no myths, no fear, and respect for the ones who live there.",
    ctaGuide: "What to do if you see a shark",
    ctaGuideHref: "/en/what-to-do-if-you-see-a-shark",
    ctaSecond: "For hotels and travel brands",
    ctaSecondHref: "#partneri",
    imgAlt: "Sharky Paul diving with a dugong in the Red Sea",
  },
  kickers: { story: "Story", sharks: "Sharks", exp: "Expeditions", music: "Music", partners: "Work with me", coll: "Collection" },
  paths: {
    title: "What you’ll find here",
    go: "Discover",
    items: [
      { kicker: "Sharks", title: "No myths, no fear", href: "#prirucka", img: "/images/media/mask.jpg", w: 1600, h: 900, pos: "42% 50%", alt: "Sharky Paul underwater in a diving mask" },
      { kicker: "Expeditions", title: "The Red Sea in small groups", href: "#expedice", img: "/images/media/turtle.jpg", w: 1079, h: 898, pos: "50% 60%", alt: "Sharky Paul underwater with a sea turtle" },
      { kicker: "Music", title: "Afro Tribal Bounce", href: "#music", img: "/images/brand/dj-decks.webp", w: 900, h: 836, pos: "62% 50%", alt: "Sharky Paul at the DJ decks" },
      { kicker: "Work with me", title: "For hotels and travel brands", href: "#partneri", img: "/images/media/jetty.jpg", w: 1000, h: 1333, pos: "50% 40%", alt: "Sharky Paul on a jetty by the sea" },
    ],
  },
  stats: {
    title: "Sharky Paul in numbers",
    items: [
      { n: "3.6M", t: "total views on TikTok" },
      { n: "476K", t: "views on the best TikTok video" },
      { n: "96%", t: "of TikTok viewers from Czechia and Slovakia (12 months)" },
      { n: "2010", t: "first dive" },
    ],
    note: "Source: TikTok Analytics, as of 29 Oct 2026.",
  },
  story: {
    title: "The ocean is not a water park.",
    lede: "It is their world. We are only guests there.",
    paras: [
      "My first dives were in the summer of 2010 on the island of Brač, Croatia: wrecks at 28 metres, a cave and my first night dive. Since then, every holiday I have has ended up in the ocean.",
      "The moment that changed everything was in Marsa Alam, Egypt: my first shark, an oceanic whitetip. Not a monster – a calm, curious animal in its own home. That encounter became Sharky Paul.",
      "Today I create short videos that replace shark myths with verified facts and give holidaymakers practical safety advice for the Red Sea. I write free guides, speak to hotel guests and produce my own music.",
      "To me, Respect the Locals means respect for marine life and for the people who live by the sea.",
    ],
    creds: [
      "PADI Advanced Open Water Diver",
      "SDI Open Water Diver",
      "General Biology of The Great White Shark – Craig Anthony Ferreira (South African White Shark Research Institute)",
      "Tactical first-aid course (THOR Tactical)",
      "Author of two ocean guides",
    ],
    signoff: "Pavel",
    imgAlt: "Sharky Paul in a wetsuit on a boat",
    caption: "Out at sea",
  },
  exp: {
    title: "Expeditions in small groups",
    paras: [
      "No mass tourism. I take small groups of people who care about the sea as much as I do.",
      "I’ll show you the sea through my eyes: where to look for turtles and dugongs, how to behave on the reef and what to do if you meet a shark.",
    ],
    partnerLabel: "Our partner for Red Sea expeditions",
    partnerLogoAlt: "DiveZen Retreats logo",
    partnerTitle: "DiveZen Retreats and Hamada",
    partnerText:
      "Our partner for Red Sea expeditions is DiveZen Retreats, a company co-founded by PADI instructor Hamada. A week on a yacht at Sataya Reef, where you can swim with wild dolphins. Hamada was also my instructor for PADI Advanced Open Water.",
    partnerLink: "divezenretreats.com",
    imgAlt: "Sharky Paul underwater with two turtles on a sandy seabed",
    caption: "Green turtles at Abu Dabbab, Red Sea",
  },
  sharks: {
    title: "Sharks without the myths",
    videoTitle: "Megalodon today? An AI visualisation",
    videoPlay: "Play video",
    videoCaption: "AI visualisation: what a megalodon would look like if it lived today – and why it can't.",
    intro: "Most fear of sharks comes from films. My facts come from the Florida Museum (International Shark Attack File) and the SharkSmart programme.",
    guideTitle: "Prevention guide",
    guideText:
      "How to stay safe around sharks: behaviour, emergencies, equipment, a checklist and the myths worth correcting. The guide is in Czech; the English articles below cover the essentials.",
    guideMeta: "PDF in Czech, 9 A4 pages, 7 MB",
    guideCta: "Download the guide",
    guideAlt: "Cover of the Prevention guide – how to stay safe around sharks",
    inApp:
      "Are you inside the TikTok or Instagram app? It often can’t download files. Tap the three dots in the top corner, choose Open in browser and download the guide there.",
    shareText: "Free shark safety guide 🦈",
    reads: [
      {
        href: "/en/respect-the-locals-diving-ethics",
        title: "Respect the Locals: 10 rules",
        text: "Don't touch, don't feed, take nothing. How to be a good guest underwater and on the road, based on Green Fins and WWF. New.",
        go: "Read the article",
      },
      {
        href: "/en/shark-bite-first-aid",
        title: "Shark bite first aid: 8 steps",
        text: "Pressure, tourniquet, warmth, hospital. Based on DAN and the 2025 guidelines.",
        go: "Read the article",
      },
      {
        href: "/en/red-sea-sharks",
        title: "Sharks of the Red Sea: 8 species",
        text: "Oceanic whitetips at Elphinstone, hammerheads at Daedalus, threshers on offshore reefs. Where, when and how to behave.",
        go: "Read the article",
      },
      {
        href: "/en/red-sea-snorkeling-safety",
        title: "Safe snorkeling in the Red Sea",
        text: "The biggest risk for snorkelers isn't sharks – it's drowning. 9 rules based on DAN and NOAA.",
        go: "Read the article",
      },
      {
        href: "/en/why-the-ocean-needs-sharks",
        title: "Why the ocean needs sharks",
        text: "Oceanic sharks and rays have declined by 71% since 1970. What it means for the reef you snorkel on.",
        go: "Read the article",
      },
      {
        href: "/en/how-sharks-sense-the-world",
        title: "How sharks sense the world: 6 senses",
        text: "Can they smell a drop of blood a mile away? No. Hearing, smell, vision and electroreception without the myths.",
        go: "Read the article",
      },
      {
        href: "/en/shark-repellents",
        title: "Shark repellents: what works",
        text: "Scientists tested 5 deterrents on white sharks. Only one made a measurable difference.",
        go: "Read the article",
      },
      {
        href: "/en/greenland-shark",
        title: "Greenland shark: older than the USA",
        text: "The longest-living vertebrate: at least 272 years, growing under 1 cm a year.",
        go: "Read the article",
      },
      {
        href: "/en/uss-indianapolis",
        title: "USS Indianapolis: 4 days among sharks",
        text: "The ship that carried the Hiroshima bomb and the worst shark attack in history.",
        go: "Read the article",
      },
      {
        href: "/en/dangerous-marine-animals-egypt",
        title: "What you step on in Egypt",
        text: "7 dangerous animals on Red Sea beaches and first aid.",
        go: "Read the article",
      },
      {
        href: "/en/what-to-do-if-you-see-a-shark",
        title: "What to do if you see a shark",
        text: "Seven steps for divers and snorkellers.",
        go: "Read the steps",
      },
      {
        href: "/en/biggest-great-white-sharks",
        title: "Biggest great white sharks",
        text: "Deep Blue, the 6.1 m record and why 10-metre great whites aren't documented.",
        go: "Read the article",
      },
      {
        href: "/en/megalodon-shark",
        title: "Megalodon shark",
        text: "When it lived, how big it was and why it can't live in the Mariana Trench.",
        go: "Read the article",
      },
      {
        href: "/en/shark-myths",
        title: "Shark myths",
        text: "What people believe and what we actually know.",
        go: "Read the myths",
      },
      {
        href: "/en/app",
        title: "Sharky Paul app",
        text: "The shark encounter steps on your phone, even without signal on the boat.",
        go: "Open the app",
      },
    ],
  },
  music: {
    title: "Afro Tribal Bounce",
    lede: "African and tribal rhythms fused with modern electronic music.",
    paras: [
      "I’ve been behind the decks since 1999, formerly as Kristian Calderon: top Czech clubs and my own event brand, Pure Electra events. Since 2010 I’ve produced my own tracks in Ableton Live.",
      "The music carries the same message as my videos: respect for the ocean and its predators.",
    ],
    sets: [
      { time: "Day", text: "Pool and beach sets, deep and chill Afro." },
      { time: "Sunset", text: "Sunset sessions on the beach or a rooftop." },
      { time: "Night", text: "Energetic Afro Tribal Bounce for the evening crowd." },
    ],
    lineupLabel: "Played alongside",
    lineup: "Nicky Romero, W&W, Nari & Milani and Get Far",
    spotifyCta: "Listen on Spotify",
    trackCta: "Nuru ya Usiku on all platforms",
    trackHref: "https://distrokid.com/hyperfollow/sharkypaul/nuru-ya-usiku",
    bookingCta: "Book a DJ set",
    imgAlt: "Sharky Paul – portrait against a blue underwater background",
    imgAlt2: "Sharky Paul at the DJ decks",
    videos: [
      { kicker: "New music video", title: "Sharky Paul – I Am Africa (Official Video)", id: "zOxHobxVdp0" },
      { kicker: "Music video", title: "Sharky Paul – Nuru ya Usiku (Official Video)", id: "7ESkf49tGvs" },
    ],
  },
  coll: {
    title: "Collection",
    intro: "What I dive in and what I wear around the harbour. My own design, small runs.",
    gear: {
      state: "Coming soon",
      title: "Ocean Gear, Core Collection",
      text: "Men’s UPF 50+ rashguard, board shorts, women’s one-piece UPF 50+ rashguard and bikini. The launch will be announced on TikTok and Instagram.",
      alt1: "Sharky Paul Ocean Gear – men’s UPF 50+ rashguard with the Respect the Locals logo",
      alt2: "Sharky Paul Ocean Gear Core Collection – rashguard, women’s one-piece rashguard, board shorts and bikini",
    },
    bomber: {
      state: "Made to order, limited edition",
      title: "Luxury Bomber, Captain of the Harbor",
      text: "Black bomber with a red quilted lining and embroidered patches. On the back: Captain of the Harbor – the legend of a giant hammerhead off Florida that even got its own Shark Week episode.",
      cta: "Enquire about the bomber",
      alt: "Sharky Paul Luxury Bomber – made-to-order limited edition with Respect the Locals, Shark Educator and Captain of the Harbor patches",
    },
    cargoTitle: "Rare cargo",
    cargoText: "Hard-to-find goods straight from the source – from Egypt, Bali, Madagascar and wherever my travels take me. Limited runs, hand-picked.",
    cargo: [
      { name: "Egyptian herbs", desc: "Dried herbs and spices from the oases and markets of Upper Egypt.", state: "In stock" },
      { name: "Egyptian jasmine oil", desc: "100% natural jasmine oil and menthol crystals from Egyptian markets.", state: "In stock" },
      { name: "Signature perfume", desc: "An oceanic-oriental fragrance made to my own formula.", state: "Limited" },
      { name: "E-book: Dovolená u moře bez průšvihu", desc: "Snorkelling, sharks, first aid by the sea and reef etiquette (72 pages, in Czech). CZK 10 from every copy goes to shark conservation.", state: "Coming soon" },
      { name: "Wood and furniture from Bali", desc: "Handmade furniture and decor from tropical wood.", state: "Coming soon" },
      { name: "Madagascar vanilla", desc: "Genuine vanilla pods straight from the growers.", state: "Coming soon" },
      { name: "Moroccan saffron", desc: "Hand-harvested in small batches from Moroccan fields.", state: "Coming soon" },
    ],
    cargoCta: "Ask about availability",
  },
  partners: {
    title: "For hotels, travel brands and dive centres",
    text: "I bring the ocean to your guests: a shark talk in the evening, a DJ set by the pool and videos for Czech and Slovak travellers.",
    kit: "Media kit",
    kitPdf: "Media kit PDF",
    booking: "Booking",
    bookingHref: "/en/booking",
    mediaKitHref: "/kit",
    offer: [
      { t: "A talk for your guests", d: "Sharks without the myths, currents and other situations tourists often underestimate." },
      { t: "DJ sets", d: "Chill Afro by the pool in the day, Afro Tribal Bounce at night." },
      { t: "Content for your channels", d: "Videos, live streams and photos from your property." },
    ],
    imgAlt: "Portrait of Sharky Paul",
  },
};
