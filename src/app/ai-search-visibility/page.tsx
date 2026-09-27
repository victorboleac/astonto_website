import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { DarkCTA } from "@/components/DarkCTA";
import { pricing } from "@config/pricing";
import { siteConfig } from "@config/site";

const description =
  "Measure how ChatGPT, Perplexity, Gemini and Google AI Overviews recommend your company against four competitors. Audit £950 + VAT, 90-day sprint and monitoring.";

export const metadata: Metadata = {
  title: "AI Search Visibility: Audit, Optimisation & Monitoring",
  description,
  alternates: { canonical: "/ai-search-visibility" },
  openGraph: {
    title: "ASTONTO AI Search Visibility: Audit, Optimisation & Monitoring",
    description,
    url: "/ai-search-visibility",
    siteName: "ASTONTO",
    locale: "en_GB",
    type: "website",
  },
  twitter: { card: "summary", title: "ASTONTO AI Search Visibility", description },
  robots: { index: true, follow: true },
};

const factors = [
  {
    title: "Consistent entity details",
    body: "The same company name, services, locations and people across your website, Companies House, directories and profiles. Conflicting details make a company harder to describe with confidence.",
  },
  {
    title: "Answer-ready pages",
    body: "Plain statements of what you do, for whom and where, near the top of the page, with headings that match the questions buyers ask. Comparison and service pages that an assistant can quote.",
  },
  {
    title: "Structured data",
    body: "Organization, Service and FAQ markup that states facts in a machine-readable form. It does not guarantee anything on its own, but it removes ambiguity.",
  },
  {
    title: "Independent sources",
    body: "Trade media, industry directories, reviews and partner pages that describe you. Answers frequently lean on third-party sources rather than a company's own claims.",
  },
];

const sectors = [
  { name: "Managed IT & technology services", note: "Buyers ask for specialists by sector and location. Our first industry study of this market is in review." },
  { name: "Legal services", note: "Practice areas, jurisdictions and partner credentials need to be unambiguous." },
  { name: "Accountancy & advisory", note: "Specialisms and client types are often compressed into generic descriptions." },
  { name: "B2B consultancies", note: "Positioning is frequently too abstract for an assistant to match to a buyer’s question." },
  { name: "Property & real estate", note: "Location coverage and service lines vary by office and are easily conflated." },
  { name: "Professional services", note: "Firms with several offices or brands risk being described inconsistently." },
];

export default function AISearchVisibilityPage() {
  const { check, audit, sprint, monitoring } = pricing;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/ai-search-visibility#service`,
    name: "ASTONTO AI Search Visibility",
    serviceType: "AI search visibility audit, optimisation and monitoring",
    description,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: ["GB", "EU"],
    url: `${siteConfig.url}/ai-search-visibility`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Search Visibility services",
      itemListElement: [
        { "@type": "Offer", name: check.name, price: "0", priceCurrency: "GBP" },
        { "@type": "Offer", name: audit.name, price: String(audit.price), priceCurrency: "GBP", url: `${siteConfig.url}/services/ai-visibility-audit` },
        { "@type": "Offer", name: sprint.name, price: String(sprint.price), priceCurrency: "GBP", url: `${siteConfig.url}/services/90-day-optimisation-sprint` },
        {
          "@type": "Offer",
          name: monitoring.name,
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: String(monitoring.priceFrom), priceCurrency: "GBP", unitText: "MONTH" },
        },
      ],
    },
  };

  const tiers = [
    { ...check, href: check.ctaHref, detail: "one buyer question, one observed finding" },
    { ...audit, href: "/services/ai-visibility-audit", detail: audit.billingLabel },
    { ...sprint, href: "/services/90-day-optimisation-sprint", detail: sprint.monthlyOption },
    { ...monitoring, href: monitoring.ctaHref, detail: "after an audit or sprint" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <header className="max-w-3xl space-y-5">
        <SectionLabel>AI Search Visibility</SectionLabel>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-navy leading-tight">
          What do AI assistants tell buyers about your company?
        </h1>
        <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
          AI Search Visibility is whether ChatGPT, Perplexity, Gemini and Google AI Overviews name your company when
          buyers ask for a supplier, how strongly they recommend it, and how accurately they describe it. ASTONTO
          measures this against four competitors under controlled, repeated tests, then helps you close the gaps.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link href="/services/ai-visibility-audit" className="px-6 py-3.5 rounded-lg bg-navy hover:bg-navy-deep text-white font-bold text-sm text-center">
            See the 24-hour audit
          </Link>
          <Link href="#pricing" className="px-6 py-3.5 rounded-lg bg-surface hover:bg-surface-soft text-navy border border-line text-sm font-semibold text-center">
            Pricing
          </Link>
        </div>
      </header>

      {/* How it differs from SEO */}
      <section id="seo" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-2">
          <SectionLabel>Not the same as SEO</SectionLabel>
          <h2 className="text-2xl font-bold text-navy">A ranking is not a recommendation.</h2>
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-6 rounded-2xl bg-surface border border-line space-y-2">
            <p className="font-mono text-xs text-muted uppercase tracking-wider">SEO reporting asks</p>
            <p className="text-ink-soft leading-relaxed">Where does our page rank for a keyword? How much traffic does it get? Which links point to it?</p>
          </div>
          <div className="p-6 rounded-2xl bg-surface-tint border border-cyan/30 space-y-2">
            <p className="font-mono text-xs text-cyan-deep uppercase tracking-wider">AI Search Visibility asks</p>
            <p className="text-ink-soft leading-relaxed">Are we named at all? Recommended or merely listed? Described accurately? Against which competitors, and on the strength of which sources?</p>
          </div>
          <p className="sm:col-span-2 text-ink-soft leading-relaxed">
            The two overlap, because assistants draw on web content. But companies that rank well in search are not
            always the ones assistants recommend, and a mention with caveats can do more harm than no mention.
          </p>
        </div>
      </section>

      {/* What we measure */}
      <section id="competitors" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl space-y-2">
          <SectionLabel>What we measure</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Evidence, not a single screenshot.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            ["Mentions vs recommendations", "Whether an assistant endorses you, lists you neutrally, recommends you only with caveats, or repeats a negative claim. See the recommendation classes in the PULSE Method."],
            ["Four named competitors", "AI answers are relative. Every audit tests your company and four agreed competitors on the same prompt set."],
            ["Repeated runs", "Assistants are non-deterministic, so each prompt is run several times. Reported scores reflect patterns, not one-off answers."],
            ["Location and language", "Answers vary by market. Each test fixes a location and language so results are comparable over time."],
          ].map(([title, body]) => (
            <div key={title} className="p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-2">
              <h3 className="text-lg font-bold text-navy">{title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
        <div id="platforms" className="scroll-mt-24 flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="text-muted">Platforms tested:</span>
          {["ChatGPT", "Perplexity", "Gemini", "Google AI Overviews"].map((p) => (
            <span key={p} className="px-3 py-1.5 rounded-full bg-surface border border-line text-navy">{p}</span>
          ))}
        </div>
      </section>

      {/* Factors */}
      <section id="factors" className="scroll-mt-24 p-8 sm:p-10 rounded-3xl bg-surface-tint border border-cyan/30 space-y-8">
        <div className="max-w-3xl space-y-3">
          <SectionLabel>What we test for</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Signals that plausibly shape AI answers.</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            No one outside the AI companies knows exactly how answers are formed. These are the factors we examine and
            change during a sprint, and then re-test. We treat them as hypotheses to measure, not guarantees.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {factors.map((f, i) => (
            <div key={f.title} className="p-6 rounded-2xl bg-surface border border-line space-y-2">
              <span className="font-mono text-xs text-cyan-deep font-bold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-bold text-navy">{f.title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl space-y-2">
          <SectionLabel>Services &amp; pricing</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Start small. Commit when the evidence justifies it.</h2>
          <p className="text-sm text-ink-soft leading-relaxed">{audit.creditPolicy}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              id={tier === tiers[3] ? "monitoring" : undefined}
              className={`scroll-mt-24 p-6 rounded-2xl bg-surface border shadow-sm flex flex-col gap-4 ${tier === tiers[1] ? "border-2 border-cyan-deep" : "border-line"}`}
            >
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-navy leading-snug">{tier.name}</h3>
                <p className="font-mono font-bold text-cyan-deep">{tier.priceLabel}</p>
                <p className="text-xs font-mono text-muted">{tier.detail}</p>
              </div>
              <p className="text-sm text-ink-soft leading-relaxed">{tier.description}</p>
              <ul className="text-xs text-ink-soft space-y-1.5 flex-1">
                {tier.included.slice(0, 6).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-cyan-deep font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href={tier.href} className="block text-center py-3 rounded-lg bg-navy hover:bg-navy-deep text-white font-bold text-xs">
                {tier.ctaText} →
              </Link>
            </div>
          ))}
        </div>
        <p className="text-xs font-mono text-muted">
          All prices exclude VAT. Sprint scope covers one entity, one principal market, one language and up to four
          competitors; wider scopes are quoted separately.
        </p>
      </section>

      {/* Sectors */}
      <section id="sectors" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-3">
          <SectionLabel>Who it is for</SectionLabel>
          <h2 className="text-2xl font-bold text-navy">B2B and professional-services firms.</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Where buyers research suppliers carefully and a single recommendation can be worth a large contract.
          </p>
        </div>
        <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sectors.map((s) => (
            <li key={s.name} className="p-5 rounded-xl bg-surface border border-line space-y-1">
              <p className="font-bold text-navy">{s.name}</p>
              <p className="text-sm text-ink-soft leading-relaxed">{s.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Local businesses */}
      <section id="local" className="scroll-mt-24 p-6 sm:p-8 rounded-2xl bg-surface border border-line flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-lg font-bold text-navy">Running a local or trade business?</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Our audits are built for B2B firms. For trades, clinics and local services, Groportune applies ASTONTO’s
            research at a scale and price that fits, alongside websites and Google Maps work. Groportune is operated by
            Softgenix LTD, a separate company.
          </p>
        </div>
        <a href="https://groportune.com" target="_blank" rel="noopener" className="shrink-0 font-mono text-sm font-bold text-cyan-deep hover:underline">
          groportune.com ↗
        </a>
      </section>

      <p className="p-4 rounded-xl bg-surface-soft border border-line text-xs font-mono text-muted text-center">
        Results reflect observed performance within the documented prompt set and testing period. They do not represent
        every possible AI answer and do not guarantee future visibility.
      </p>

      <DarkCTA
        headline="See what AI assistants say about you."
        supportingText="Start with a free 20-minute check: one real buyer question, one observed finding, and an honest view on whether an audit is worth it."
        ctaText={check.ctaText}
        ctaHref={check.ctaHref}
      />
    </div>
  );
}
