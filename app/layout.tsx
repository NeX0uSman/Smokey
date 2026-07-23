import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  Barlow_Condensed,
} from "next/font/google";
import "./globals.css";
import DisclaimerBlock from "./components/DisclaimerBlock";

// Definicja czcionek z przypisaniem zmiennych CSS
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta", // Mapuje się bezpośrednio na --font-sans w Tailwind v4
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair", // Mapuje się bezpośrednio na --font-display
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-barlow", // Dodatkowa zmienna jeśli potrzebujesz
});

export const metadata: Metadata = {
  title: "Smokey vapeshop — Estetyka Kontrolowanej Inhalacji",
  description:
    "Najbardziej sterylny i minimalistyczny koncept vape shopów w aglomeracji poznańskiej.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${barlowCondensed.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
