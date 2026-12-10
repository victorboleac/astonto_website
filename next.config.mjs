/**
 * Retired URLs. Every page of the earlier research site permanently (301) redirects to the homepage,
 * in one hop, so old links and search results keep working. /services and /pricing are live pages
 * again, so they are no longer redirected; the old pages under /services/ still are.
 */
const HOME = "/";

/** Pages that existed until the December 2026 relaunch. */
const researchSite = [
  "/about",
  "/faq",
  "/research",
  "/research/:path*",
  "/ai-search-visibility",
  "/pulse-method",
  "/services/:path+",
  "/feed.xml",
  "/systems",
  "/systems/:path*",
];

/** URLs retired in earlier consolidations. They used to point at pages that no longer exist. */
const earlier = [
  "/answer-signal",
  "/answersignal",
  "/answer_signal",
  "/compare",
  "/compare/answersignal-vs-traditional-seo-reporting",
  "/compare/ai-search-visibility-vs-traditional-seo-reporting",
  "/compare/ai-visibility-audit-vs-website-audit",
  "/compare/independent-research-vs-generic-ai-ranking-claims",
  "/compare/managed-optimisation-sprint-vs-one-off-recommendations",
  "/compare/pulse-method-vs-mention-count-tracking",
  "/industries",
  "/industries/accountancy-firms",
  "/industries/b2b-consultancies",
  "/industries/legal-services",
  "/industries/managed-it-services",
  "/industries/professional-services",
  "/industries/property-and-real-estate",
  "/resources",
  "/resources/ai-search-visibility-vs-seo",
  "/resources/how-structured-data-supports-machine-understanding",
  "/resources/how-to-create-answer-ready-service-and-comparison-pages",
  "/resources/how-to-improve-company-visibility-in-ai-search",
  "/resources/what-makes-a-company-citable-by-ai-systems",
  "/resources/how-to-audit-chatgpt-ai-recommendations",
  "/resources/how-to-compare-ai-visibility-with-competitors",
  "/resources/what-should-an-ai-visibility-audit-include",
  "/resources/how-to-choose-an-ai-search-visibility-company",
  "/resources/what-is-a-pulse-score",
  "/resources/why-ai-mentions-are-not-recommendations",
  "/resources/why-ai-recommendations-vary-by-location-and-language",
  "/compare/:path*",
  "/industries/:path*",
  "/resources/:path*",
  "/admin",
  "/admin/:path*",
];

/** Pages from the earlier drafts of this relaunch, each sent to the nearest new page, in UK and US form. */
const drafts = {
  "/services": "/",
  "/audit": "/contact",
  "/audit/thanks": "/thanks",
  "/how-it-works": "/implementation-studio",
  "/work": "/",
  "/why-deterministic": "/implementation-studio",
};

export const retired = {
  ...Object.fromEntries([...researchSite, ...earlier].map((source) => [source, HOME])),
  ...drafts,
  ...Object.fromEntries(Object.entries(drafts).map(([from, to]) => [`/us${from}`, to === "/thanks" ? to : `/us${to === "/" ? "" : to}`])),
  "/llms-full.txt": "/llms.txt",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    // The US version is built but switched off (US_ENABLED in lib/region.ts). Keep these two in step.
    const usOff = [
      { source: "/us", destination: "/", statusCode: 302 },
      { source: "/us/:path*", destination: "/:path*", statusCode: 302 },
    ];
    // While the Founder Offer runs (FOUNDER_OFFER in config/offer.ts) the site is one page. Keep the two flags in step.
    const FOUNDER_OFFER = true;
    const offerOnly = FOUNDER_OFFER
      ? ["/stack-shrinker", "/implementation-studio", "/pricing"].map((source) => ({ source, destination: "/", statusCode: 302 }))
      : [];
    return [...offerOnly, ...usOff, ...Object.entries(retired).map(([source, destination]) => ({
      source,
      destination,
      // A literal 301 (Next's `permanent: true` sends 308).
      statusCode: 301,
    }))];
  },
};

export default nextConfig;
