/**
 * Retired addresses. Each one redirects (301) in a single hop to the page that replaced it,
 * so old links and search results keep working. Campaign tags are passed on by Next.
 */
/** Addresses of the earlier research site. Its subject now lives on one page, /research. */
const research = [
  "/research/:path+",
  "/ai-search-visibility",
  "/pulse-method",
  "/services/:path+",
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
];

/** Pages of the December 2026 site and its drafts, each sent to the nearest page. */
const pages = {
  "/about": "/",
  "/faq": "/#faq",
  "/feed.xml": "/research",
  "/systems": "/",
  "/systems/:path*": "/",
  "/services": "/",
  "/work": "/",
  "/how-it-works": "/",
  "/why-deterministic": "/",
  "/implementation-studio": "/",
  // The old services site was written for accounting firms.
  "/stack-shrinker": "/accountants",
  "/pricing": "/#offer",
  "/audit": "/#book",
  "/audit/thanks": "/thanks",
  "/contact": "/#book",
  "/us": "/",
  "/us/:path*": "/",
  "/admin": "/",
  "/admin/:path*": "/",
  "/llms-full.txt": "/llms.txt",
};

export const retired = { ...Object.fromEntries(research.map((source) => [source, "/research"])), ...pages };

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    // A literal 301 (Next's `permanent: true` sends 308).
    return Object.entries(retired).map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
};

export default nextConfig;
