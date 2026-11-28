import type { Metadata } from "next";
import { Bodoni_Moda, Geist, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import "./page.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bodoni", display: "swap" });
const geist = Geist({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist", display: "swap" });
// Script fallbacks: only downloaded when Devanagari text is on screen.
const devaSerif = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400"], variable: "--font-deva-serif", display: "swap", preload: false });
const devaSans = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500"], variable: "--font-deva-sans", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "Sakhi: check your investments, in your language",
  description: "A free, honest check of the mutual funds you already hold, then one small step. For women investing across India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${geist.variable} ${devaSerif.variable} ${devaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
