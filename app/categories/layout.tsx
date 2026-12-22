import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All categories",
  description: "Browse the MASU global marketplace category directory: property, vehicles, factories, machinery, electronics, fashion, agriculture, business assets, aircraft, vessels, art, antiques and more. Open to everyone, no registration required.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
