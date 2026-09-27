import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { getAllContent } from "@lib/content";
import { siteConfig } from "@config/site";

export const metadata: Metadata = {
  title: "Independent AI Research & Observational Methodology",
  description: "ASTONTO studies the observable behaviour of commercial LLMs and generative recommendation engines.",
  alternates: {
    canonical: "/research",
  },
  openGraph: {
    title: "Independent AI Research & Observational Methodology",
    description: "ASTONTO studies the observable behaviour of commercial LLMs and generative recommendation engines.",
    url: "/research",
    siteName: "ASTONTO",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Independent AI Research & Observational Methodology",
    description: "ASTONTO studies the observable behaviour of commercial LLMs and generative recommendation engines.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function ResearchPage() {
  const articles = getAllContent("research");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <SectionLabel>Independent Research</SectionLabel>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-navy">
          Observational LLM & Generative Engine Research
        </h1>
        <p className="text-base text-ink-soft leading-relaxed">
          ASTONTO studies outputs that users can observe. We do not claim access to proprietary model internals or unreleased vendor algorithms.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-3">
        <h2 className="text-lg font-bold text-navy">Black-Box Evaluation Framework</h2>
        <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
          Because commercial AI platform vendors do not publish real-time internal weights, empirical evaluation relies on controlled black-box testing. We isolate observable input signals, prompt variations, and output consistency across ChatGPT, Perplexity, Gemini, and Google AI Overviews.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-navy">Published Studies & Methodology Notes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((item) => (
            <div key={item.meta.slug} className="p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                {item.meta.imageUrl && (
                  <div className="overflow-hidden rounded-xl h-44 bg-surface-soft">
                    <img
                      src={item.meta.imageUrl}
                      alt={item.meta.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                )}
                <div className="flex justify-between items-center text-xs text-muted font-mono">
                  <span>{item.meta.category || "Methodology"}</span>
                  <span>{item.meta.publishedAt}</span>
                </div>
                <h3 className="text-lg font-bold text-navy hover:text-cyan-deep transition-colors">
                  <Link href={`/research/${item.meta.slug}`}>{item.meta.title}</Link>
                </h3>
                <p className="text-xs text-ink-soft line-clamp-3 leading-relaxed">{item.meta.description}</p>
              </div>
              <div className="pt-2 flex justify-between items-center text-xs font-mono">
                <span className="text-cyan-deep font-semibold">Reliability: {item.meta.reliability || "High"}</span>
                <Link href={`/research/${item.meta.slug}`} className="text-navy hover:text-cyan-deep font-bold">
                  Read Study →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs font-mono text-muted">
          In methodology review: a study of how AI assistants recommend managed IT providers in Greater Manchester.
          Studies are published only after methodology and technical review.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section id="ethics" className="scroll-mt-24 p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-navy">Ethics &amp; independence</h2>
          <ul className="text-xs sm:text-sm text-ink-soft leading-relaxed space-y-2 list-disc pl-4">
            <li>Every published finding is backed by preserved, verbatim AI outputs and a documented prompt set.</li>
            <li>We test only publicly available interfaces and never claim knowledge of model internals.</li>
            <li>We accept no commercial arrangement that would restrict or pre-determine research results.</li>
            <li>Client names, metrics and results are never published without written consent.</li>
            <li>We do not promise rankings, citations or recommendations from any AI platform.</li>
          </ul>
        </section>

        <section id="citation" className="scroll-mt-24 p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-navy">Citing ASTONTO research</h2>
          <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
            You are welcome to quote or reference our published research. Please cite the organisation, study title,
            methodology version and URL, and quote findings together with their testing period and reliability rating.
          </p>
          <p className="text-xs font-mono text-navy bg-surface-soft border border-line rounded-lg p-3">
            ASTONTO (2026). <em>Study title</em>. PULSE Method v1.0. {siteConfig.url}/research/…
          </p>
        </section>
      </div>
    </div>
  );
}
