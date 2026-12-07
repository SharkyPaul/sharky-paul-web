import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { smyslyEn } from "../../content/smysly";

const URL = "https://www.sharkypaul.com/en/how-sharks-sense-the-world";

export const metadata: Metadata = {
  title: "How Sharks Sense the World: 6 Shark Senses",
  description:
    "How far can a shark hear and smell blood? Can sharks see colour? What are the ampullae of Lorenzini? A shark's 6 senses from verified sources, and why the drop-of-blood story is a myth.",
  alternates: {
    canonical: "/en/how-sharks-sense-the-world",
    languages: { en: "/en/how-sharks-sense-the-world", cs: "/jak-zralok-vnima-svet", "x-default": "/en/how-sharks-sense-the-world" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "How Sharks Sense the World: 6 Senses",
    description: "Hearing, smell, lateral line, vision, electroreception, taste and touch. No myths, only documented facts.",
    images: [{ url: "/images/og/en-how-sharks-sense-the-world.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={smyslyEn} />;
}
