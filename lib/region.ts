import type { Metadata } from "next";
import { pageMeta } from "@lib/page-meta";
import type { Region } from "@config/pricing";

export type { Region };

/**
 * Set to true to launch the US version. Until then the US pages stay built but are switched off:
 * /us addresses redirect to the UK page, the UK/US switch is hidden, and search engines are not told about them.
 * Decided by Victor on 10 December 2026: UK only for now.
 */
export const US_ENABLED = false;

/** The UK site lives at the root and the US site under /us. Same pages, each with its own prices. */
export const regions: Record<Region, { prefix: string; label: string; country: string; hreflang: string; currency: "GBP" | "USD" }> = {
  uk: { prefix: "", label: "UK", country: "United Kingdom", hreflang: "en-GB", currency: "GBP" },
  us: { prefix: "/us", label: "US", country: "United States", hreflang: "en-US", currency: "USD" },
};

/** Pages that exist once, for both regions. */
export const sharedPaths = ["/privacy", "/terms", "/cookies", "/accessibility", "/thanks"];

export const regionFromPath = (pathname: string | null): Region =>
  pathname === "/us" || pathname?.startsWith("/us/") ? "us" : "uk";

/** "/pricing" for the UK, "/us/pricing" for the US. Shared pages are never prefixed. */
export function regionPath(region: Region, path: string): string {
  if (!path.startsWith("/") || sharedPaths.some((p) => path === p || path.startsWith(`${p}/`))) return path;
  const full = `${regions[region].prefix}${path === "/" ? "" : path}`;
  return full || "/";
}

/** Metadata for one page in one region, with links between the two versions for search engines. */
export function regionMeta(region: Region, page: { title: string; description: string; path: string }): Metadata {
  const base = pageMeta({ ...page, path: regionPath(region, page.path) });
  return {
    ...base,
    alternates: {
      canonical: regionPath(region, page.path),
      languages: !US_ENABLED ? undefined : {
        "en-GB": regionPath("uk", page.path),
        "en-US": regionPath("us", page.path),
        "x-default": regionPath("uk", page.path),
      },
    },
    openGraph: { ...base.openGraph, locale: region === "us" ? "en_US" : "en_GB" },
  };
}
