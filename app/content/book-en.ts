import type { StepContent } from "../components/StepArticle";

// English sales page for "Sea Holiday Survival Guide" (EN edition of the Czech e-book V31).
// Payhip product link for the English edition. While empty, /en/buy shows "coming soon".
export const PAYHIP_URL_EN = "https://payhip.com/b/8uRmI";

export const bookEn: StepContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/book",
  altUrl: "/kniha",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Sharky Paul · E-book · 72 pages",
  title: "Sea Holiday Survival Guide",
  lead: "Do you know what to do if a stonefish stings you in Egypt? Or if a current pulls you away from the beach? I put everything I've learned about the sea since 2010 into one e-book – from my first dives in Croatia to the longimanus sharks of the Red Sea. No scare stories, just checked facts and my own underwater photos.",
  heroImage: {
    src: "/images/ebook/cover-en.jpg",
    alt: "Sea Holiday Survival Guide – e-book cover, Sharky Paul",
    width: 800,
    height: 1280,
  },
  topCta: { label: "Buy the e-book", url: "/en/buy", note: "PDF download right after payment · $0.50 from every copy goes to shark conservation" },
  steps: [
    { title: "First aid at sea", text: "Heavy bleeding and tourniquets, stonefish and lionfish stings, cone snails, blue-ringed octopus, sea snakes, jellyfish, anaphylaxis, drowning and CPR. Step by step, based on current guidelines.", image: { src: "/images/ebook/ukazka/en-46.webp", alt: "Sample page from the e-book: venomous fish stings", width: 900, height: 1273, credit: "A real page from the e-book" } },
    { title: "Sharks without the hysteria", text: "Which sharks live where you're going, what to do if you meet one, and why the risk is far smaller than you think.", image: { src: "/images/ebook/ukazka/en-24.webp", alt: "Sample page from the e-book: sharks", width: 900, height: 1273, credit: "A real page from the e-book" } },
    { title: "The predators nobody expects", text: "Small, inconspicuous animals that are often a bigger risk to holidaymakers than sharks. How to recognise them and stay out of trouble.", image: { src: "/images/ebook/ukazka/en-29.webp", alt: "Sample page from the e-book: stonefish", width: 900, height: 1273, credit: "A real page from the e-book" } },
    { title: "Safe snorkelling", text: "The gear you actually need, pressure and breathing, currents, panic, cramp and distress signals.", image: { src: "/images/ebook/ukazka/en-7.webp", alt: "Sample page from the e-book: Why snorkel", width: 900, height: 1273, credit: "A real page from the e-book" } },
    { title: "Top destinations", text: "Red Sea, Maldives, Azores, Adriatic, Philippines, Great Barrier Reef, Ningaloo and Hawaii: where to snorkel, what lives there and what to prepare for.", image: { src: "/images/ebook/ukazka/en-31.webp", alt: "Sample page from the e-book: Top destinations", width: 900, height: 1273, credit: "A real page from the e-book" } },
    { title: "Respect the Locals", text: "Ten reef rules, so there's still something to see in ten years' time – for your kids too.", image: { src: "/images/ebook/ukazka/en-36.webp", alt: "Sample page from the e-book: Reef rules", width: 900, height: 1273, credit: "A real page from the e-book" } },
    { title: "Bonus: sea legends and diving legends", text: "The Kraken, megalodon, the Bermuda Triangle and the people who got us underwater, from Halley's diving bell to James Cameron.", image: { src: "/images/ebook/ukazka/en-62.webp", alt: "Sample page from the e-book: Diving legends", width: 900, height: 1273, credit: "A real page from the e-book" } },
  ],
  signsTitle: "Who it's for",
  signs: [
    "Anyone heading to the seaside – even if you've never had a mask on.",
    "Parents who want to know what to do if something goes wrong.",
    "Snorkellers who want to see more and damage nothing.",
    "A gift for someone flying to the Red Sea this year.",
  ],
  worksTitle: "Also good to know",
  works: [
    "$0.50 from every copy goes to shark conservation through Be Sea. I publish every donation at sharkypaul.com/en/donations.",
    "Facts are checked against ERC 2025 guidelines, DAN, NOAA and other sources. The full source list is in the book.",
  ],
  faqTitle: "FAQ",
  faq: [
    { q: "What format is it?", a: "PDF, 72 pages, in English. You can download it straight after payment and read it on your phone, tablet or computer." },
    { q: "Does it work as a gift?", a: "Yes. Buy it and send the PDF to whoever is heading to the sea." },
    { q: "Does it replace a first-aid course?", a: "No. It's general information. I still recommend taking a first-aid course." },
  ],
  guideTitle: "Get the e-book",
  guideText: "PDF, 72 pages, instant download. $0.50 from every copy goes to shark conservation.",
  guideCta: "Buy the e-book",
  guideUrl: "/en/buy",
  relatedTitle: "Free reading",
  related: [
    { label: "What to do if you see a shark", url: "/en/what-to-do-if-you-see-a-shark" },
    { label: "Dangerous marine animals in Egypt", url: "/en/dangerous-marine-animals-egypt" },
    { label: "Shark myths", url: "/en/shark-myths" },
  ],
  shareText: "Sea Holiday Survival Guide – an e-book by Sharky Paul",
  sourcesTitle: "Sources used in the book (selection)",
  sources: [
    { name: "DAN – Divers Alert Network", url: "https://dan.org" },
    { name: "European Resuscitation Council – Guidelines 2025", url: "https://www.erc.edu" },
    { name: "NOAA Ocean Service", url: "https://oceanservice.noaa.gov" },
  ],
  disclaimer: "General information only. It doesn't replace a first-aid course, training or your local guide's instructions. In an emergency call the local emergency number (Egypt 123, EU 112, UK 999, US 911, Australia 000).",
  datePublished: "2026-11-30",
};
