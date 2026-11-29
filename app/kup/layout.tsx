import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Koupit e-book – Sharky Paul",
  robots: { index: false, follow: true },
};

export default function KupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
