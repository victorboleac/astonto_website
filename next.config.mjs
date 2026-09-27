/** Retired URLs → the page that now carries their content. Keeps search equity and old links working. */
export const retired = {
  // Old brand
  "/answer-signal": "/ai-search-visibility",
  "/answersignal": "/ai-search-visibility",
  "/answer_signal": "/ai-search-visibility",

  // Pricing and monitoring now live on the service overview
  "/pricing": "/ai-search-visibility#pricing",
  "/services/monitoring": "/ai-search-visibility#monitoring",

  // Comparison pages
  "/compare": "/ai-search-visibility",
  "/compare/answersignal-vs-traditional-seo-reporting": "/ai-search-visibility#seo",
  "/compare/ai-search-visibility-vs-traditional-seo-reporting": "/ai-search-visibility#seo",
  "/compare/ai-visibility-audit-vs-website-audit": "/services/ai-visibility-audit",
  "/compare/independent-research-vs-generic-ai-ranking-claims": "/research#ethics",
  "/compare/managed-optimisation-sprint-vs-one-off-recommendations": "/services/90-day-optimisation-sprint",
  "/compare/pulse-method-vs-mention-count-tracking": "/pulse-method",

  // Industry pages
  "/industries": "/ai-search-visibility#sectors",
  "/industries/accountancy-firms": "/ai-search-visibility#sectors",
  "/industries/b2b-consultancies": "/ai-search-visibility#sectors",
  "/industries/legal-services": "/ai-search-visibility#sectors",
  "/industries/managed-it-services": "/ai-search-visibility#sectors",
  "/industries/professional-services": "/ai-search-visibility#sectors",
  "/industries/property-and-real-estate": "/ai-search-visibility#sectors",

  // Resource notes, merged into the pages below
  "/resources": "/faq",
  "/resources/ai-search-visibility-vs-seo": "/ai-search-visibility#seo",
  "/resources/how-structured-data-supports-machine-understanding": "/ai-search-visibility#factors",
  "/resources/how-to-create-answer-ready-service-and-comparison-pages": "/ai-search-visibility#factors",
  "/resources/how-to-improve-company-visibility-in-ai-search": "/ai-search-visibility#factors",
  "/resources/what-makes-a-company-citable-by-ai-systems": "/ai-search-visibility#factors",
  "/resources/how-to-audit-chatgpt-ai-recommendations": "/services/ai-visibility-audit#self-check",
  "/resources/how-to-compare-ai-visibility-with-competitors": "/services/ai-visibility-audit#self-check",
  "/resources/what-should-an-ai-visibility-audit-include": "/services/ai-visibility-audit",
  "/resources/how-to-choose-an-ai-search-visibility-company": "/faq",
  "/resources/what-is-a-pulse-score": "/pulse-method",
  "/resources/why-ai-mentions-are-not-recommendations": "/pulse-method#classes",
  "/resources/why-ai-recommendations-vary-by-location-and-language": "/pulse-method#variation",

  // Removed CMS
  "/admin": "/",
  "/admin/login": "/",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    return Object.entries(retired).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
