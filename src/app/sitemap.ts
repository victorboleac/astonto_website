import { MetadataRoute } from "next";
import { siteConfig } from "@config/site";
import { getAllContent } from "@lib/content";

export const dynamic = "force-static";

const pages: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/ai-search-visibility", priority: 0.9 },
  { path: "/services/ai-visibility-audit", priority: 0.9 },
  { path: "/services/90-day-optimisation-sprint", priority: 0.8 },
  { path: "/pulse-method", priority: 0.8 },
  { path: "/research", priority: 0.8 },
  { path: "/faq", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/privacy", priority: 0.2 },
  { path: "/cookies", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const research = getAllContent("research")
    .filter((item) => !item.meta.noindex)
    .map((item) => ({
      url: `${baseUrl}/research/${item.meta.slug}`,
      lastModified: new Date(item.meta.modifiedAt || item.meta.publishedAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    ...pages.map((p) => ({
      url: `${baseUrl}${p.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...research,
  ];
}
