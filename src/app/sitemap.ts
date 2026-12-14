import { MetadataRoute } from "next";
import { siteConfig } from "@config/site";

export const dynamic = "force-static";

export const publishedPaths: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/construction-recruitment", priority: 0.9 },
  { path: "/accountants", priority: 0.9 },
  { path: "/research", priority: 0.3 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/cookies", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publishedPaths.map((p) => ({
    url: `${siteConfig.url}${p.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));
}
