import type { Metadata } from "next";
import { Outfit, Space_Mono, Lobster } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
});

const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "Arnhem Lekker & Groen — Duurzame Horeca",
    template: "%s | Arnhem Lekker & Groen",
  },
  description:
    "Samen maken we de Arnhemse horeca duurzamer. Minder voedselverspilling, meer plantaardig, meer smaak.",
  keywords: ["Arnhem", "duurzaam", "horeca", "voedselverspilling", "plantaardig", "restaurants", "groen"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={`${outfit.variable} ${spaceMono.variable} ${lobster.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col grain">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 pt-20">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
