import type { Metadata } from "next";
import BookingPage, { type BookingContent } from "../components/BookingPage";

export const metadata: Metadata = {
  title: "Booking: DJ a přednášky o žralocích",
  description:
    "Objednej si Sharky Paula: DJ sety Afro Tribal Bounce, večery „Shark Night“ o žralocích pro hosty hotelů.",
  alternates: { canonical: "/booking", languages: { cs: "/booking", en: "/en/booking", "x-default": "/en/booking" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/booking",
    locale: "cs_CZ",
    title: "Booking Sharky Paul – DJ, potápěč, žraloci",
    description: "DJ sety, večery o žralocích a obsahové spolupráce pro hotely, cestovky a potápěčská centra.",
    images: [{ url: "/images/og-sharkypaul.jpg", width: 1200, height: 630 }],
  },
};

const c: BookingContent = {
  lang: "cs",
  url: "https://www.sharkypaul.com/booking",
  altUrl: "/en/booking",
  altLabel: "English",
  homeUrl: "/",
  homeLabel: "Domů",
  eyebrow: "Booking · Hotely · Cestovky · Kluby · Potápěčská centra",
  title: "Booking Sharky Paul",
  lead: "Potápěč, popularizátor žraloků a DJ od roku 1999, dnes se stylem Afro Tribal Bounce. Jeden host, víc zážitků: hudba na večery, příběhy z oceánu pro hosty a obsah, který osloví české a slovenské cestovatele.",
  offers: [
    {
      title: "DJ sety – Afro Tribal Bounce",
      text: "Sunset sessions, pool a beach party, klubové noci. Africké a kmenové rytmy propojené s moderní elektronickou taneční hudbou. Za pulty od roku 1999 (dříve jako Kristian Calderon): top české kluby, line-upy s Nicky Romerem, W&W, Nari & Milani a Get Far.",
      get: "Set na míru prostoru a času: přes den deep a chill Afro u bazénu nebo na pláži, večer energický Afro Tribal Bounce.",
      forWho: "Hotely, resorty, beach bary, kluby a akce.",
      how: "Napíšeš místo, termín a typ akce. Domluvíme délku setu a techniku a pošlu návrh.",
    },
    {
      title: "Shark Night pro hosty",
      text: "Večerní program pro rodiny i dospělé v češtině nebo slovenštině: mýty vs. fakta o žralocích, proudy a další situace, které turisté u moře často podceňují, bezpečné šnorchlování a potápění a přístup Respect the Locals. Část o žralocích vychází z doporučení Florida Museum (ISAF) a SharkSmart.",
      get: "Večerní program o žralocích a bezpečném chování u moře pro hosty, s prostorem na otázky.",
      forWho: "Hotely a resorty s českými a slovenskými hosty, cestovní kanceláře a potápěčská centra.",
      how: "Domluvíme termín a publikum (rodiny, nebo dospělí) a program přizpůsobím.",
    },
    {
      title: "Obsahová spolupráce pro CZ/SK trh",
      text: "Krátká videa pro TikTok, Instagram Reels a YouTube Shorts s tvým hotelem, útesem nebo potápěčským centrem – pro české a slovenské cestovatele.",
      get: "UGC videa na výšku pro vaše sítě a web, fotky a surové záběry, příspěvky na mých profilech a TikTok LIVE z místa. Přesný rozsah je v media kitu.",
      forWho: "Hotely, cestovní kanceláře, potápěčská centra a značky vybavení.",
      how: "Krátká domluva e-mailem, plán záběrů, natáčení na místě a dodání do 7 dnů po pobytu.",
    },
    {
      title: "Expedice a skupinové zájezdy",
      text: "Malé privátní skupiny v Rudém moři ve spolupráci s DiveZen Retreats a PADI instruktorem Hamadou. Otevřeno spolupráci s hotely a centry v dalších destinacích, např. na Kapverdách.",
      get: "Malá privátní skupina v Rudém moři s DiveZen Retreats a PADI instruktorem Hamadou.",
      forWho: "Potápěči a šnorchlaři, cestovní kanceláře a hotely, které chtějí program pro skupinu.",
      how: "Napíšeš termín a velikost skupiny a pošlu návrh.",
    },
  ],
  whyTitle: "Proč Sharky Paul",
  why: [
    "Jedna objednávka, tři formáty: DJ set, program pro hosty a obsah.",
    "Mluví přímo k českým a slovenským cestovatelům: 3,6 milionu zhlédnutí na TikToku, 96 % publika z Česka a Slovenska.",
    "Vzdělávání o žralocích podložené odbornými zdroji – hosté se ve vodě cítí jistěji.",
    "Respect the Locals: respekt k mořskému životu i místním komunitám.",
  ],
  contactTitle: "Kontakt",
  contactText: "Napiš místo, termín a o co máš zájem (DJ set, Shark Night, obsah nebo kombinace). Ozveme se s dostupností a návrhem.",
  email: "info@sharkypaul.com",
  inquiryCta: "Poptat spolupráci",
  inquirySubject: "Poptávka spolupráce – Sharky Paul",
  inquiryBody: "Dobrý den,\n\nMísto nebo hotel:\nTermín:\nO co máte zájem (DJ set, Shark Night, obsah, expedice):\nPočet hostů nebo velikost skupiny:\n\nDěkuji.",
  labels: { get: "Co dostaneš", forWho: "Pro koho", how: "Jak to probíhá" },
  emailCta: "Napsat e-mail",
  igCta: "Napsat na Instagramu",
  listenCta: "Poslechnout na Spotify",
};

export default function Page() {
  return <BookingPage c={c} />;
}
