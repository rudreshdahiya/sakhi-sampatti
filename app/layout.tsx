import type { Metadata } from "next";
import { Martel, Mukta } from "next/font/google";
import "./page.css";
import { bootScript } from "./lib/boot";

// Both faces are drawn for Latin and Devanagari together (Ek Type), so Hindi keeps the same voice as English.
// Google serves each script as its own file, so Devanagari is only downloaded when it is on screen.
const martel = Martel({ subsets: ["latin", "devanagari"], weight: ["800"], variable: "--font-martel", display: "swap" });
const mukta = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "600"], variable: "--font-mukta", display: "swap" });

export const metadata: Metadata = {
  title: "Sakhi Sampatti: figure your money out, in your language",
  description: "See all your funds in one place, explained in your language. For women investing across India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${martel.variable} ${mukta.variable}`}>
      <head>
        {/* Theme before paint, and a .js class so script-only states never hide content when scripting is off. */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
