import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { snorchlovaniEn } from "../../content/snorchlovani";

const URL = "https://www.sharkypaul.com/en/red-sea-snorkeling-safety";

export const metadata: Metadata = {
  title: "Safe Snorkeling in the Red Sea & Egypt: 9 Rules",
  description:
    "How to snorkel safely in Egypt and the Red Sea: buddy, currents, warning signs, full-face masks, boats and the reef. Rules based on DAN and NOAA.",
  alternates: {
    canonical: "/en/red-sea-snorkeling-safety",
    languages: { en: "/en/red-sea-snorkeling-safety", cs: "/snorchlovani-rude-more", "x-default": "/en/red-sea-snorkeling-safety" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "Safe Snorkeling in the Red Sea: 9 Rules That Get You Home",
    description: "The biggest risk for snorkelers isn't sharks – it's drowning. Currents, fatigue, boats and what to do about them.",
    images: [{ url: "/images/og/en-red-sea-snorkeling-safety.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={snorchlovaniEn} />;
}
