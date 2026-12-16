import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SHARKY TRAVEL INTELLIGENCE – ve vývoji",
  description: "Projekt plánovače cest a srovnávání nabídek ve vývoji. Zatím bez veřejných cen.",
  alternates: { canonical: "/stig" },
  robots: { index: false, follow: true },
};

export default function StigLayout({ children }: { children: React.ReactNode }) {
  return children;
}
