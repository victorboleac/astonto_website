import { siteConfig } from "@config/site";
import { pageMeta } from "@lib/page-meta";

export const metadata = pageMeta({
  title: "Cookie policy | Astonto",
  description: "This site sets no advertising, analytics or tracking cookies.",
  path: "/cookies",
});

const mail = <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>;

export default function CookiesPage() {
  return (
    <div className="page section">
      <h1 className="h1">Cookie policy</h1>
      <div className="prose-page mt-8">
        <p className="text-slate">Last updated: December 2026</p>
        <h2>What we use</h2>
        <p>This website sets no advertising, analytics or tracking cookies, and stores nothing in your browser to identify you.</p>
        <p>If you arrive from a link with campaign tags, the page remembers them only while it is open, and sends them with the booking form if you submit it. They are gone when you close the page.</p>

        <h2>Questions</h2>
        <p>Email {mail}.</p>
      </div>
    </div>
  );
}
