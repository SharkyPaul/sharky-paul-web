import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { odpuzovaceEn } from "../../content/odpuzovace";

const URL = "https://www.sharkypaul.com/en/shark-repellents";

export const metadata: Metadata = {
  title: "Shark Repellents: What Works and What Doesn't",
  description:
    "Do shark repellents and the SharkBanz magnetic bracelet work? Scientists tested 5 products on white sharks. Only one made a measurable difference, and none guarantees safety.",
  alternates: {
    canonical: "/en/shark-repellents",
    languages: { en: "/en/shark-repellents", cs: "/odpuzovace-zraloku", "x-default": "/en/shark-repellents" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "Shark Repellents: What Works and What Doesn't",
    description: "5 deterrents tested on white sharks: the electric Freedom+ Surf helped, magnets and wax did not.",
    images: [{ url: "/images/og/en-shark-repellents.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={odpuzovaceEn} />;
}
