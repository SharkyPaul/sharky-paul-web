import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tahák první pomoci u moře – stažení",
  robots: { index: false, follow: true },
  alternates: { canonical: "/downloads/sharky-paul-tahak-prvni-pomoc.pdf" },
};

export default function TahakLayout({ children }: { children: React.ReactNode }) {
  return children;
}
