import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { bookEn } from "../../content/book-en";

export const metadata: Metadata = {
  title: "Sea Holiday Survival Guide – e-book by Sharky Paul",
  description:
    "First aid at sea, sharks without the hysteria, venomous sea creatures, safe snorkelling and top destinations. 72-page PDF e-book by diver Sharky Paul.",
  alternates: { canonical: "/en/book", languages: { cs: "/kniha", en: "/en/book", "x-default": "/en/book" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/en/book",
    locale: "en_GB",
    title: "Sea Holiday Survival Guide – e-book by Sharky Paul",
    description: "Know what to do if a stonefish stings you? Everything in one e-book.",
    images: [{ url: "/images/ebook/cover-en.jpg", width: 800, height: 1280 }],
  },
};

export default function Page() {
  return <StepArticle c={bookEn} />;
}
