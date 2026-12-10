import React from "react";
import { regionPath, type Region } from "@lib/region";
import { pricing, priceLabel } from "@config/pricing";
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from "@lib/schema";
import { services } from "@content/site";
import { PageHero, PrimaryCta, SecondaryCta, SectionHead, CtaPanel } from "@/components/Blocks";
import { StackReport } from "@/components/Mocks";
import { ToolGrid } from "@/components/Sections";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { WithTodos } from "@/components/Todo";

export const stackShrinkerInfo = (region: Region) => ({
  title: "Stack Shrinker + AI Spend Audit for Accounting Firms — Astonto",
  description: `We audit what your accounting firm pays for, remove overlapping tools and rebuild the work in a cheaper stack. Audit ${priceLabel(region, "spend-audit")}.`,
  path: "/stack-shrinker",
});

const steps = [
  ["Audit", "We list every subscription, seat and AI tool your firm pays for, who uses it, and what it costs."],
  ["Remove", "We mark the tools that do the same job and the seats nobody uses. You decide what goes."],
  ["Rebuild", "We move the work into the cheaper stack. Nothing is switched off until its replacement works."],
  ["Report", "Every month: what you run, what it costs, what to remove. So the stack stays small."],
];

const faqs = [
  { question: "What do you need from us for the audit?", answer: "A list of what you pay for, or access to your software invoices, and time with the person who looks after your tools." },
  { question: "Do you cancel subscriptions for us?", answer: "No. We show you what to remove and why. You or your team cancel, once the work has moved." },
  { question: "What does the monthly report cover?", answer: "What you run, what it costs, and what to remove. New tools and price rises show up there too." },
];

export function StackShrinkerView({ region }: { region: Region }) {
  const meta = stackShrinkerInfo(region);
  const lines = pricing[region].filter((l) => l.service === "stack-shrinker");
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([{ name: "Home", item: regionPath(region, "/") }, { name: "Stack Shrinker", item: regionPath(region, meta.path) }]),
          getServiceSchema({ name: services.shrinker.name, description: meta.description, path: regionPath(region, meta.path), lines, region }),
          getFAQSchema(faqs),
        ]}
      />
      <PageHero
        pill="Service 01"
        title="Stack Shrinker +"
        accent="AI Spend Audit"
        lead={services.shrinker.body}
        visual={<StackReport region={region} />}
      >
        <PrimaryCta>Book a spend audit · {priceLabel(region, "spend-audit")}</PrimaryCta>
        <SecondaryCta href="/pricing">See pricing</SecondaryCta>
      </PageHero>

      <section className="section">
        <div className="page">
          <SectionHead kicker="How it works" title="Four steps," accent="then every month." />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, b], i) => (
              <li key={t} className="rounded-card border border-white/80 bg-white/80 p-6 shadow-float">
                <span className="font-mono text-[12px] text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3 mt-3">{t}</h3>
                <p className="mt-2 text-[15px] text-slate">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHead kicker="What we check" title="Every tool," accent="every seat." lead="Practice management to AI assistant seats. We look at what each one does, not just what it costs." />
            <dl className="mt-8 divide-y divide-line rounded-2xl border border-white/80 bg-white/70 shadow-float">
              {lines.map((l) => (
                <div key={l.id} className="flex items-baseline justify-between gap-4 px-5 py-4">
                  <dt className="text-[15px] font-semibold text-ink">{l.item}</dt>
                  <dd className="text-right text-[15px] text-ink">
                    <WithTodos text={priceLabel(region, l.id)} /> <span className="text-[13px] text-slate">{l.label ? l.unit : "after the audit"}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7">
            <ToolGrid />
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Questions" title="About the" accent="audit." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaPanel title="Find out what your stack" accent="really costs." body="We list everything your firm pays for, show what overlaps, and give you the plan to remove it." note="We reply within 24 hours." />
    </>
  );
}
