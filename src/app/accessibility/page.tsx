import { siteConfig } from "@config/site";
import { pageMeta } from "@lib/page-meta";

export const metadata = pageMeta({
  title: "Accessibility | Astonto",
  description: "How this site is built to be usable by everyone, and how to tell us when it is not.",
  path: "/accessibility",
});

const mail = <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>;

export default function AccessibilityPage() {
  return (
    <div className="page section">
      <h1 className="h1">Accessibility</h1>
      <div className="prose-page mt-8">
        <p className="text-slate">Last updated: December 2026</p>
        <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>

        <h2>What we do</h2>
        <ul>
          <li>Everything works by keyboard, with a visible focus outline.</li>
          <li>Each page has one main heading and a clear structure.</li>
          <li>Text and buttons are chosen for strong contrast.</li>
          <li>The questions and answers open without JavaScript.</li>
          <li>A link lets you skip straight to the main content.</li>
        </ul>

        <h2>Tell us about a problem</h2>
        <p>Email {mail} or call {siteConfig.contact.telephone}.</p>
      </div>
    </div>
  );
}
