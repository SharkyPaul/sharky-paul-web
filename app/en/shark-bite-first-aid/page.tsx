import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { kousnutiEn } from "../../content/kousnuti";

const URL = "https://www.sharkypaul.com/en/shark-bite-first-aid";

export const metadata: Metadata = {
  title: "Shark Bite First Aid: 8 Steps That Matter",
  description:
    "What to do after a shark bite: call for help, press on the wound, when to use a tourniquet and why small bites need a doctor. Based on DAN and 2025 guidelines.",
  alternates: {
    canonical: "/en/shark-bite-first-aid",
    languages: { en: "/en/shark-bite-first-aid", cs: "/prvni-pomoc-kousnuti-zralokem", "x-default": "/en/shark-bite-first-aid" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "Shark bite first aid: 8 steps",
    description: "Pressure, tourniquet, warmth, hospital. Save it before your trip to the sea.",
    images: [{ url: "/images/og/en-shark-bite-first-aid.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={kousnutiEn} />;
}
