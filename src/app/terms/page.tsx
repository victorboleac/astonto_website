import type { Metadata } from "next";
import { siteConfig } from "@config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "ASTONTO Terms of Use governing website access, intellectual property, and liability limits.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Use",
    description: "ASTONTO Terms of Use governing website access, intellectual property, and liability limits.",
    url: "/terms",
    siteName: "ASTONTO",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Use",
    description: "ASTONTO Terms of Use governing website access, intellectual property, and liability limits.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-8">
      <div className="space-y-4 border-b border-line pb-6">
        <h1 className="text-3xl sm:text-4xl font-semibold text-navy">Terms of Use</h1>
        <p className="text-xs font-mono text-muted">Last updated: August 2026</p>
      </div>

      <div className="space-y-8 text-sm sm:text-base text-ink leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-navy">1. Agreement to Terms</h2>
          <p>
            By accessing or using the website of <strong>{siteConfig.legalName}</strong> (trading as <strong>{siteConfig.name}</strong>), you agree to be bound by these Terms of Use and our <a href="/privacy" className="text-cyan-deep font-semibold hover:underline">Privacy Notice</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-navy">2. Services &amp; Scope</h2>
          <p>
            Astonto audits the software businesses pay for and builds AI workflows for them. This website describes those services in general terms. The scope, price and terms of any system we build for you are set out in a separate written agreement, which takes precedence over this website.
          </p>
          <p>
            Examples shown on this site, including sample leads and run logs, are illustrations and use invented data. AI systems can make mistakes, and we do not guarantee specific commercial outcomes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-navy">3. Intellectual Property Rights</h2>
          <p>
            All content, layout designs, trademarks, and logos on this site are the intellectual property of {siteConfig.legalName}. You may quote from this site provided you attribute it to Astonto and link to the page you quote.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-navy">4. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, {siteConfig.legalName} shall not be liable for any indirect, incidental, or consequential damages arising out of your access to or use of information contained on this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-navy">5. Governing Law</h2>
          <p>
            These Terms of Use are governed by and construed in accordance with the laws of England and Wales, and any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.
          </p>
        </section>
      </div>
    </div>
  );
}
