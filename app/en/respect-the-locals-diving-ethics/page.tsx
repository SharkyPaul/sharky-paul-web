import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { respectLocalsEn } from "../../content/respectLocals";

const URL = "https://www.sharkypaul.com/en/respect-the-locals-diving-ethics";

export const metadata: Metadata = {
  title: "Respect the Locals: 10 Rules for Ethical Diving and Travel",
  description:
    "How to treat sharks, turtles, coral and local people: don't touch, don't feed, take nothing, cover up instead of sunscreen chemicals, buoys not anchors. Based on Green Fins and WWF.",
  alternates: {
    canonical: "/en/respect-the-locals-diving-ethics",
    languages: { en: "/en/respect-the-locals-diving-ethics", cs: "/respect-the-locals-etika-potapeni", "x-default": "/en/respect-the-locals-diving-ethics" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "Respect the Locals: 10 rules underwater and on the road",
    description: "Don't touch, don't feed, take nothing. How to be a good guest by the sea.",
    images: [{ url: "/images/og/en-respect-the-locals-diving-ethics.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={respectLocalsEn} />;
}
