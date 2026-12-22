import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MASU — Global Universal Marketplace",
  description: "Discover the MASU vision: a connected global marketplace bringing people, products and opportunities closer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
