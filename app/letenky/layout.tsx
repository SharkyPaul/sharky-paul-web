import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hledání letenek",
  description: "Rychlé hledání letenek přes Google Flights.",
  alternates: { canonical: "/letenky" },
  // Pilot: stránka je dostupná, ale vyhledávače ji zatím neindexují (audit GPT).
  robots: { index: false, follow: true },
};

export default function LetenkyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
