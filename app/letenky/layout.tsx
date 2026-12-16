import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hledání letenek",
  description: "Rychlé hledání letenek přes Google Flights.",
  alternates: { canonical: "/letenky" },
};

export default function LetenkyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
