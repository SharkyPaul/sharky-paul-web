import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { zralociRudeMoreEn } from "../../content/zralociRudeMore";

const URL = "https://www.sharkypaul.com/en/red-sea-sharks";

export const metadata: Metadata = {
  title: "Sharks of the Red Sea: 8 Species You May Meet in Egypt",
  description:
    "Which sharks live in the Red Sea and where to see them in Egypt: oceanic whitetips at Elphinstone, hammerheads at Daedalus and the Brothers, grey reef sharks and threshers on offshore reefs. Seasons and behaviour.",
  alternates: {
    canonical: "/en/red-sea-sharks",
    languages: { en: "/en/red-sea-sharks", cs: "/zraloci-v-rudem-mori", "x-default": "/en/red-sea-sharks" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "Sharks of the Red Sea: 8 species you may meet in Egypt",
    description: "Oceanic whitetips at Elphinstone, hammerheads at Daedalus, threshers on offshore reefs. Where, when and how to behave.",
    images: [{ url: "/images/og/en-red-sea-sharks.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={zralociRudeMoreEn} />;
}
