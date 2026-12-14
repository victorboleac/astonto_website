import type { Metadata } from "next";
import { siteConfig } from "@config/site";
import { landingPages } from "@content/pages";

/**
 * Title, description, canonical and share tags for one page. Titles are used exactly as given.
 * A landing page has its own opengraph-image file, and naming a picture here would replace it. Other pages borrow the homepage picture.
 */
export function pageMeta(page: { title: string; description: string; path: string }): Metadata {
  const share = landingPages.some((p) => p.path === page.path) ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630 }] };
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
      ...share,
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, ...share },
    robots: { index: true, follow: true },
  };
}
