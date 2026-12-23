import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/privacy.html",
    },
    sitemap: "https://voxxai.dev/sitemap.xml",
    host: "https://voxxai.dev",
  };
}
