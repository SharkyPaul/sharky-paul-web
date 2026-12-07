import type { Metadata } from "next";
import ArticleHub from "../../components/ArticleHub";
import { hubEn } from "../../content/hub";

export const metadata: Metadata = {
  title: "Sharks & Ocean: all articles | Sharky Paul",
  description:
    "What to do if you see a shark, dangerous marine animals in Egypt, safe snorkelling, shark myths and true stories from the sea. Sourced articles by Sharky Paul.",
  alternates: { canonical: "/en/sharks", languages: { en: "/en/sharks", cs: "/zraloci", "x-default": "/en/sharks" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/en/sharks",
    locale: "en_US",
    title: "Sharks & Ocean – articles by Sharky Paul",
    description: "Stay safe by the sea, sharks without myths and true stories from the sea.",
    images: [{ url: "/images/og-sharkypaul.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ArticleHub c={hubEn} />;
}
