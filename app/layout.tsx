import type { Metadata } from "next";
import { Martel, Mukta } from "next/font/google";
import "./page.css";

// Both faces are drawn for Latin and Devanagari together (Ek Type), so Hindi keeps the same voice as English.
// Google serves each script as its own file, so Devanagari is only downloaded when it is on screen.
const martel = Martel({ subsets: ["latin", "devanagari"], weight: ["800"], variable: "--font-martel", display: "swap" });
const mukta = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "600"], variable: "--font-mukta", display: "swap" });

export const metadata: Metadata = {
  title: "Sakhi: check your investments, in your language",
  description: "A free, honest check of the mutual funds you already hold, then one small step. For women investing across India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${martel.variable} ${mukta.variable}`}>
      <head>
        {/* Lets CSS hide the phone help sheet only when scripting runs; without it the form shows in the page. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
