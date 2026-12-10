import type { Metadata } from "next";
import { siteConfig } from "@config/site";

/** Title, description, canonical and share tags for one page. Titles are used exactly as given. */
export function pageMeta(page: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: siteConfig.name,
      locale: "en_GB",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description },
    robots: { index: true, follow: true },
  };
}
