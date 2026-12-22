import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MASU — Global Universal Marketplace", description: "Discover, buy and sell across the global marketplace." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
