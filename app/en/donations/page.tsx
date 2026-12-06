import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { donationsEn } from "../../content/donations-en";

export const metadata: Metadata = {
  title: "Part of every e-book goes to shark conservation | Sharky Paul",
  description:
    "Transparent donation log: $0.50 from every English e-book (CZK 10 from every Czech one) goes to shark conservation through Be Sea. Every donation published with date and amount.",
  alternates: { canonical: "/en/donations", languages: { cs: "/dary", en: "/en/donations", "x-default": "/en/donations" } },
  openGraph: {
    type: "article",
    url: "https://www.sharkypaul.com/en/donations",
    locale: "en_GB",
    title: "Part of every e-book goes to shark conservation",
    description: "Every donation published with date and amount.",
    images: [{ url: "/images/og-sharkypaul.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={donationsEn} />;
}
