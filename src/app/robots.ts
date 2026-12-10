import { MetadataRoute } from "next";
import { siteConfig } from "@config/site";

// One wildcard rule on purpose: a list of named crawlers would shut out the
// search and AI agents that are not on it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
