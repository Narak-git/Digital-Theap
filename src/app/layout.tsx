import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Kantumruy_Pro,
  Cormorant_Garamond,
  Moul,
} from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const kantumruy = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  variable: "--font-kantumruy",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const moul = Moul({
  subsets: ["khmer"],
  variable: "--font-moul",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "E-THEAP Studio | Full-Control Digital Invitation Platform (អុី ធៀប)",
  description:
    "Self-hosted, full-control bilingual Khmer & English digital e-invitation platform for weddings, engagements, merit ceremonies, birthdays, and grand openings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${kantumruy.variable} ${cormorant.variable} ${moul.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#A67C2E]/20 selection:text-[#2D2A26]">
        {children}
      </body>
    </html>
  );
}
