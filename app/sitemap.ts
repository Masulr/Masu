import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://masu-bale.netlify.app";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: base + "/categories", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/listings", changeFrequency: "monthly", priority: 0.6 },
    { url: base + "/sell", changeFrequency: "monthly", priority: 0.5 },
  ];
}
