import type { StepContent } from "../components/StepArticle";
import { dary } from "./dary";

// English version of /dary. Same donation log (app/content/dary.ts); EN book gives $0.50 per copy.
function row(d: (typeof dary)[number]) {
  if (d.datum && d.castka !== null) {
    return `${d.obdobi}: ${d.kusy} e-books sold → CZK ${d.castka} sent on ${d.datum}`;
  }
  return `${d.obdobi.replace("od spuštění e-booku", "since the e-book launch")}: Sharky Paul will send the first donation at the start of the next quarter and post the confirmation here.`;
}

export const donationsEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/donations",
  altUrl: "/dary",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · Respect the Locals · Donations",
  title: "Part of every e-book goes to shark conservation",
  lead: "From every copy of my e-book sold, I set money aside for Be Sea, a shark conservation organisation: $0.50 per copy of the English edition (Sea Holiday Survival Guide) and CZK 10 per copy of the Czech edition. I send the donation once a quarter and publish the confirmation on this page.",
  datePublished: "2026-11-30",
  steps: [
    { title: "You buy the e-book", text: "Gear, sharks, currents, emergencies, first aid at sea and my favourite destinations." },
    { title: "A fixed amount is set aside", text: "$0.50 from every English copy, CZK 10 from every Czech copy. The amount stays the same even with a discount." },
    { title: "Once a quarter I donate", text: "At the start of January, April, July and October I count the previous quarter's sales on Payhip and send the donation." },
    { title: "You'll find the proof here", text: "Every donation goes into the log below with the date and amount." },
  ],
  signsTitle: "Donation log",
  signs: dary.map(row),
  worksTitle: "Who we support: Be Sea",
  works: [
    "Be Sea (CCBC Foundation) is an organisation focused on ocean conservation.",
    "In Indonesia it fights the shark-fin trade and works to reduce shark fishing.",
    "It works with the government and local communities and educates children.",
    "In Central Europe it raises awareness of the ocean, sharks and sustainability.",
  ],
  faqTitle: "FAQ",
  faq: [
    { q: "Why a fixed amount rather than a percentage?", a: "Because it's simple and easy to check. You know exactly how much of your purchase goes to sharks." },
    { q: "How can I check it?", a: "Every quarter I add a line here with the number of e-books sold, the amount and the date of the donation." },
  ],
  guideTitle: "Heading to the sea?",
  guideText: "Sea Holiday Survival Guide: first aid at sea, sharks without the hysteria and safe snorkelling, in one e-book.",
  guideCta: "See the e-book",
  guideUrl: "/en/book",
  relatedTitle: "Read next",
  related: [
    { label: "What to do if you see a shark", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "Shark myths", url: "/en/shark-myths" },
  ],
  shareText: "Part of every Sharky Paul e-book goes to shark conservation 🦈",
  sourcesTitle: "Links",
  sources: [{ name: "Be Sea on Darujme.cz (CCBC Foundation)", url: "https://www.darujme.cz/projekt/1205750" }],
  disclaimer: "Sharky Paul is not affiliated with Be Sea; he only supports it with donations.",
};
