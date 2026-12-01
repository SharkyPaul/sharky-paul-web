import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buy the e-book – Sharky Paul",
  robots: { index: false, follow: true },
};

export default function BuyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
