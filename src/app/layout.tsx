import type { Metadata } from "next";
import { Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/config";
import { ContentProtection } from "@/components/content-protection";
import { SilverAtmosphere } from "@/components/silver-atmosphere";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "KOZAK//SYNTH — AI-born, human-finished art", template: "%s — KOZAK//SYNTH" },
  description: "Curated digital art shaped by human direction, artificial intelligence and meticulous post-production.",
  openGraph: { type: "website", siteName: siteConfig.name, title: "ART THAT FUNDS SECOND CHANCES.", description: "Curated digital art. Human-finished. Pay in crypto." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${poppins.variable} ${mono.variable}`}><ContentProtection /><SilverAtmosphere /><SiteHeader />{children}<SiteFooter /></body></html>;
}
