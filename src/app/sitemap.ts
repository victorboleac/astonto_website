import { MetadataRoute } from "next";
import { siteConfig } from "@config/site";
import { US_ENABLED } from "@lib/region";
import { FOUNDER_OFFER } from "@config/offer";

export const dynamic = "force-static";

export const publishedPaths: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/stack-shrinker", priority: 0.9 },
  { path: "/implementation-studio", priority: 0.9 },
  { path: "/pricing", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/cookies", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

/** Every page that exists in both versions, as its US path. */
export const usPaths = publishedPaths.filter((p) => p.priority > 0.2).map((p) => ({ ...p, path: `/us${p.path}` }));

export default function sitemap(): MetadataRoute.Sitemap {
  const hidden = FOUNDER_OFFER ? ["/stack-shrinker", "/implementation-studio", "/pricing"] : [];
  return [...publishedPaths.filter((p) => !hidden.includes(p.path)), ...(US_ENABLED ? usPaths : [])].map((p) => ({
    url: `${siteConfig.url}${p.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));
}
