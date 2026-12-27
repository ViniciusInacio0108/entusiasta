import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { COR_DO_NAVEGADOR } from "@/lib/cores";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Entusiasta: descubra o carro do dia",
  description:
    "Um carro por dia, uma dica e 5 chances. Acerte e monte a sua garagem.",
};

export const viewport: Viewport = {
  themeColor: COR_DO_NAVEGADOR,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${barlow.variable} ${barlowCondensed.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
