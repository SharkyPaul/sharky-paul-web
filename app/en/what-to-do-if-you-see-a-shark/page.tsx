import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { encounterEn } from "../../content/encounter";

const URL = "https://www.sharkypaul.com/en/what-to-do-if-you-see-a-shark";

export const metadata: Metadata = {
  title: "What to Do If You See a Shark: Snorkelling, Diving, Hammerheads",
  description:
    "Saw a shark while snorkelling or diving? What to do step by step, what it means if a shark circles or bumps you, and how to behave around hammerheads. Based on Florida Museum and SharkSmart advice.",
  alternates: {
    canonical: "/en/what-to-do-if-you-see-a-shark",
    languages: { en: "/en/what-to-do-if-you-see-a-shark", cs: "/co-delat-kdyz-potkas-zraloka", "x-default": "/en/what-to-do-if-you-see-a-shark" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "What to Do If You See a Shark – Step by Step",
    description: "Calm, distance, your buddy and a smooth exit. What expert sources recommend when a shark shows up.",
    images: [{ url: "/images/og/en-what-to-do-if-you-see-a-shark.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={encounterEn} />;
}
