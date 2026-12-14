import { siteConfig } from "@config/site";
import { pageMeta } from "@lib/page-meta";

export const metadata = pageMeta({
  title: "Privacy notice | Astonto",
  description: "What Astonto Ltd collects when you ask for a call, why, who processes it, and your rights.",
  path: "/privacy",
});

const mail = <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>;

export default function PrivacyPage() {
  return (
    <div className="page section">
      <h1 className="h1">Privacy notice</h1>
      <div className="prose-page mt-8">
        <p className="text-slate">Last updated: December 2026</p>
        <h2>Who is responsible</h2>
        <p>{siteConfig.legalName}, registered in {siteConfig.registeredIn}, company number {siteConfig.companyNumber}. Address: {siteConfig.address.fullAddress}. Questions about your data: {mail} or {siteConfig.contact.telephone}.</p>

        <h2>What we collect</h2>
        <p>Only what you send in the booking form or tell us directly:</p>
        <ul>
          <li>Your name and your firm</li>
          <li>An email address or a phone number</li>
          <li>The type of firm, and the manual job you describe</li>
          <li>The page you sent the form from, the first page you visited, the site that linked to us, and any campaign tags in that link</li>
        </ul>
        <p>Please do not put bank details, passwords or other people&apos;s personal information in the form.</p>

        <h2>Why, and on what basis</h2>
        <p>To reply to you, arrange the call and provide any service you ask for, and to know which of our messages led to an enquiry. Our legal basis under UK GDPR is legitimate interests.</p>

        <h2>Who processes it</h2>
        <p>Netlify hosts this website and stores form submissions for us.</p>

        <h2>How long we keep it</h2>
        <p>Only as long as we need it for your enquiry or our work with you. After that we archive it securely or erase it.</p>

        <h2>Your rights</h2>
        <p>You can ask to see, correct or erase your data, and you can object to or restrict how we use it. Email {mail}. You can also complain to the Information Commissioner&apos;s Office.</p>
      </div>
    </div>
  );
}
