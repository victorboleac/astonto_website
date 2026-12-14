import { siteConfig } from "@config/site";
import { pageMeta } from "@lib/page-meta";

export const metadata = pageMeta({
  title: "Terms of use | Astonto",
  description: "The terms for using the Astonto website.",
  path: "/terms",
});

const mail = <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>;

export default function TermsPage() {
  return (
    <div className="page section">
      <h1 className="h1">Terms of use</h1>
      <div className="prose-page mt-8">
        <p className="text-slate">Last updated: December 2026</p>
        <h2>Using this site</h2>
        <p>By using the website of {siteConfig.legalName} you agree to these terms and to our <a href="/privacy">privacy notice</a>.</p>

        <h2>Our services</h2>
        <p>This website describes our services in general terms. The scope, price and terms of any work we do for you are set out in a separate written agreement, which takes precedence over this website.</p>
        <p>We do not promise specific commercial outcomes.</p>

        <h2>Intellectual property</h2>
        <p>The content, design and logos on this site belong to {siteConfig.legalName}. You may quote from it if you name Astonto and link to the page you quote.</p>

        <h2>Limitation of liability</h2>
        <p>To the maximum extent permitted by law, {siteConfig.legalName} shall not be liable for any indirect, incidental, or consequential damages arising out of your access to or use of information contained on this website.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of England and Wales, and any disputes are subject to the exclusive jurisdiction of the courts of England and Wales.</p>
      </div>
    </div>
  );
}
