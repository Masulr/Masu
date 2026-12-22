import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "../components/language-provider";

const siteUrl = "https://masu-bale.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MASU — Everything. Everywhere. One Marketplace.",
    template: "%s | MASU Global Marketplace",
  },
  description: "Explore the MASU vision for a global universal marketplace: from everyday goods and services to real estate, factories, machinery, aircraft, vessels, art and rare collections. Public browsing, no registration required.",
  applicationName: "MASU",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MASU — Global Universal Marketplace",
    title: "MASU — Everything. Everywhere. One Marketplace.",
    description: "A global marketplace vision connecting people, products, services and business opportunities. Explore the public category directory without registration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MASU — Global Universal Marketplace",
    description: "From everyday personal belongings to entire factories. Explore the MASU vision without registration.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><LanguageProvider>{children}</LanguageProvider></body></html>;
}
