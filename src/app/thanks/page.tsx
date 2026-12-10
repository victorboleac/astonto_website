import type { Metadata } from "next";
import { siteConfig } from "@config/site";
import { PageHero, TextLink } from "@/components/Blocks";

export const metadata: Metadata = {
  title: { absolute: "Thank you — Astonto" },
  description: "We have your message. Here is what happens in the next 24 hours.",
  alternates: { canonical: "/thanks" },
  robots: { index: false, follow: true },
};

const next = [
  ["Within 24 hours", "We read what you sent and reply by email with times for a call."],
  ["On the call", "We check whether the audit or a workflow fits your firm. If neither does, we say so."],
  ["After the call", "If you go ahead, you get a fixed price and a start date. Nothing is charged before that."],
];

export default function ThanksPage() {
  return (
    <>
      <PageHero pill="Message received" title="Thank you." accent="We have it." lead="Here is what happens next." />
      <section className="page pb-10">
        <ol className="grid gap-5 md:grid-cols-3">
          {next.map(([when, what], i) => (
            <li key={when} className="rounded-card border border-white/80 bg-white/80 p-6 shadow-float">
              <span className="font-mono text-[12px] text-blue">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="h3 mt-3">{when}</h2>
              <p className="mt-2 text-[15px] text-slate">{what}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[15px] text-slate">
          Need us sooner? Call <a href={`tel:${siteConfig.contact.telephoneClean}`} className="link">{siteConfig.contact.telephone}</a>.
        </p>
        <div className="mt-6">
          <TextLink href="/">Back to the home page</TextLink>
        </div>
      </section>
    </>
  );
}
