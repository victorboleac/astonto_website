import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { DarkCTA } from "@/components/DarkCTA";
import { pricing, formatPrice } from "@config/pricing";


export const metadata: Metadata = {
  title: "24-Hour AI Visibility Audit (£950 + VAT)",
  description: "Understand how ChatGPT, Perplexity, Gemini and Google AI Overviews recommend your business compared with four competitors.",
  alternates: {
    canonical: "/services/ai-visibility-audit",
  },
  openGraph: {
    title: "24-Hour AI Visibility Audit (£950 + VAT)",
    description: "Understand how ChatGPT, Perplexity, Gemini and Google AI Overviews recommend your business compared with four competitors.",
    url: "/services/ai-visibility-audit",
    siteName: "ASTONTO",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "24-Hour AI Visibility Audit (£950 + VAT)",
    description: "Understand how ChatGPT, Perplexity, Gemini and Google AI Overviews recommend your business compared with four competitors.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AuditServicePage() {
  const auditTier = pricing.audit;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <SectionLabel>Entry Audit Offer</SectionLabel>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-navy">{auditTier.name}</h1>
        <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
          {auditTier.description}
        </p>
        <div className="p-4 rounded-xl bg-surface border border-line shadow-sm inline-block font-mono text-cyan-deep font-bold text-sm">
          Fee: {auditTier.priceLabel || formatPrice(auditTier.price)} ({auditTier.billingLabel})
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-navy">What Is Included</h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-soft">
            {auditTier.included.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-cyan-deep font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-navy">Audit Commercial Terms</h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-soft">
            {auditTier.commercialTerms.map((term, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-cyan-deep font-bold">•</span>
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-surface-tint border border-cyan/20 text-xs text-navy space-y-2 font-mono">
        <p><strong className="text-cyan-deep font-bold">Credit Policy:</strong> {auditTier.creditPolicy}</p>
        <p className="text-muted italic">{auditTier.disclaimer}</p>
      </div>

      <section id="self-check" className="scroll-mt-24 p-8 rounded-2xl bg-surface border border-line shadow-sm space-y-5">
        <div className="space-y-2 max-w-3xl">
          <SectionLabel>Before you book</SectionLabel>
          <h2 className="text-2xl font-bold text-navy">Check it yourself first</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            You can get a rough picture in an hour. It will not be as controlled as an audit, but it shows whether a
            full audit is worth paying for.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-ink-soft">
          {[
            ["Write the questions buyers ask", "Five to ten real buyer questions, in their words: “Which managed IT providers in Leeds specialise in law firms?”, not your company name."],
            ["Ask more than one assistant", "Put the same questions to ChatGPT, Perplexity, Gemini and Google (AI Overviews). Answers differ between platforms."],
            ["Repeat on different days", "Answers change between runs. One screenshot proves very little; a pattern across repeats does."],
            ["Record more than mentions", "Note whether you were recommended, merely listed, or described with caveats, and which competitors and sources appeared."],
            ["Check the facts", "Look for wrong services, old locations or outdated claims about you. These are often the quickest fixes."],
            ["Compare with four competitors", "AI answers are relative. Your position only means something next to the companies buyers compare you with."],
          ].map(([title, body], i) => (
            <li key={title} className="p-4 rounded-xl bg-surface-soft border border-line space-y-1">
              <span className="font-mono text-xs text-cyan-deep font-bold">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-bold text-navy">{title}</p>
              <p className="text-xs sm:text-sm leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted font-mono">
          The audit does this under controlled conditions: documented prompts, repeated runs, a fixed location and
          language, and preserved verbatim outputs.
        </p>
      </section>

      <div className="p-6 rounded-2xl bg-surface-tint border border-cyan/20 space-y-2">
        <h2 className="text-lg font-bold text-navy">How it differs from a website or SEO audit</h2>
        <p className="text-sm text-ink-soft leading-relaxed">
          A website audit checks your pages. An SEO audit checks how search engines rank them. This audit checks what
          AI assistants actually say to buyers about you and your competitors, and which sources they rely on. It often
          points back to website and SEO work, but it starts from the answer, not the page.
        </p>
      </div>

      <DarkCTA
        headline="Book your AI Visibility Audit."
        supportingText="Understand how ChatGPT, Perplexity, Gemini and Google AI Overviews recommend your business vs four competitors."
        ctaText={auditTier.ctaText}
        ctaHref={auditTier.ctaHref}
      />
    </div>
  );
}
