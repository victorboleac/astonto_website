import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SectionLabel } from "@/components/SectionLabel";
import { faqItems } from "@content/faqData";
import { getFAQSchema } from "@lib/schema";


export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Direct, answer-ready explanations of ASTONTO research, AI Search Visibility audits, PULSE Method, services, and pricing.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions",
    description: "Direct, answer-ready explanations of ASTONTO research, AI Search Visibility audits, PULSE Method, services, and pricing.",
    url: "/faq",
    siteName: "ASTONTO",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Frequently Asked Questions",
    description: "Direct, answer-ready explanations of ASTONTO research, AI Search Visibility audits, PULSE Method, services, and pricing.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FAQPage() {
  const faqSchema = getFAQSchema(
    faqItems.map((f) => ({ question: f.question, answer: f.answer }))
  );

  const categories = ["ASTONTO", "AI Search Visibility", "PULSE", "Services and pricing"] as const;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12">
      <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

      <div className="max-w-3xl space-y-4">
        <SectionLabel>Knowledge Base</SectionLabel>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-navy">Frequently Asked Questions</h1>
        <p className="text-base text-ink-soft leading-relaxed">
          Comprehensive, answer-ready explanations written for corporate buyers and technical evaluators.
        </p>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => {
          const categoryItems = faqItems.filter((i) => i.category === cat);
          if (categoryItems.length === 0) return null;
          return (
            <div key={cat} className="space-y-4">
              <h2 className="text-xl font-bold text-navy font-mono border-b border-line pb-2">
                {cat}
              </h2>
              <FAQAccordion items={categoryItems} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
