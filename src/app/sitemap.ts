import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://voxxai.dev",
      lastModified: new Date("2026-12-22"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
