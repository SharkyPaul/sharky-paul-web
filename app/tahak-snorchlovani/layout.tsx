import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tahák bezpečného šnorchlování – stažení",
  robots: { index: false, follow: true },
  alternates: { canonical: "/downloads/sharky-paul-tahak-snorchlovani.pdf" },
};

export default function TahakSnorchlovaniLayout({ children }: { children: React.ReactNode }) {
  return children;
}
