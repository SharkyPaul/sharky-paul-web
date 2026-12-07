import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { snorchlovaniCs } from "../content/snorchlovani";

const URL = "https://www.sharkypaul.com/snorchlovani-rude-more";

export const metadata: Metadata = {
  title: "Šnorchlování v Rudém moři bezpečně: 9 pravidel",
  description:
    "Jak bezpečně šnorchlovat v Egyptě a Rudém moři: parťák, proud, varovné signály, celoobličejová maska, lodě a útes. Pravidla podle DAN a NOAA.",
  alternates: {
    canonical: "/snorchlovani-rude-more",
    languages: { cs: "/snorchlovani-rude-more", en: "/en/red-sea-snorkeling-safety", "x-default": "/en/red-sea-snorkeling-safety" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "cs_CZ",
    title: "Šnorchlování v Rudém moři: 9 pravidel, která tě vrátí domů",
    description: "Největší riziko šnorchlařů nejsou žraloci, ale utonutí. Proud, únava, lodě – a co s tím.",
    images: [{ url: "/images/og/snorchlovani-rude-more.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={snorchlovaniCs} />;
}
