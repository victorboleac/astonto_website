import React from "react";
import { regionPath, type Region } from "@lib/region";
import { pricing, priceLabel } from "@config/pricing";
import { siteConfig } from "@config/site";
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from "@lib/schema";
import { services, workflow } from "@content/site";
import { PageHero, PrimaryCta, SecondaryCta, SectionHead, CtaPanel } from "@/components/Blocks";
import { WorkflowBoard } from "@/components/Mocks";
import { WorkflowGallery } from "@/components/Sections";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Todo } from "@/components/Todo";

export const implementationStudioInfo = (region: Region) => ({
  title: "AI Implementation Studio for Accounting Firms — Astonto",
  description: `Pick one workflow and we build it in 90 days: client onboarding, bookkeeping, invoicing, chasing or reporting. From ${priceLabel(region, "studio-build").split("–")[0]}.`,
  path: "/implementation-studio",
});

const plan = [
  ["Map", "We sit with the people who do the work today and write down every step, exception and approval."],
  ["Build and test", "We build the workflow on rules, with AI only reading documents and drafting, and test it on real cases."],
  ["Run alongside", "It runs next to your team. Someone on your team approves anything that touches money or clients."],
  ["Hand over", "Your team runs it day to day. We keep it running and fix it, for a monthly fee."],
];

const faqs = [
  { question: "Why only one workflow?", answer: "Because one workflow done properly saves more than five done halfway. When it works, you can start the next." },
  { question: "Will AI send anything to our clients on its own?", answer: "No. AI reads documents and writes drafts. Someone on your team approves anything that touches money or clients, and every action is logged." },
  { question: "What happens after 90 days?", answer: `Your team uses it every day. We keep it running, monitor it and fix it for ${priceLabel("uk", "studio-run")} a month in the UK.` },
];

export function ImplementationStudioView({ region }: { region: Region }) {
  const meta = implementationStudioInfo(region);
  const lines = pricing[region].filter((l) => l.service === "implementation-studio");
  const regionFaqs = faqs.map((f, i) =>
    i === 2 ? { ...f, answer: `Your team uses it every day. We keep it running, monitor it and fix it for ${priceLabel(region, "studio-run")} a month.` } : f
  );
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([{ name: "Home", item: regionPath(region, "/") }, { name: "Implementation Studio", item: regionPath(region, meta.path) }]),
          getServiceSchema({ name: services.studio.name, description: meta.description, path: regionPath(region, meta.path), lines, region }),
          getFAQSchema(regionFaqs),
        ]}
      />
      <PageHero pill="Service 02" title="AI Implementation" accent="Studio" lead={services.studio.body} visual={<WorkflowBoard />}>
        <PrimaryCta>Start a workflow</PrimaryCta>
        <SecondaryCta href="/pricing">From {priceLabel(region, "studio-build").split("–")[0]}</SecondaryCta>
      </PageHero>

      <section className="section">
        <div className="page">
          <SectionHead kicker="The workflow" title="From onboarding" accent="to the monthly report." lead="This is the example workflow for an accounting firm. We build one step of it, or the whole line, depending on where your hours go." />
          <ol className="mt-12 grid gap-3 lg:grid-cols-5">
            {workflow.map((w, i) => (
              <li key={w.key} className="relative rounded-card border border-white/80 bg-white/80 p-5 shadow-float">
                <span className="font-mono text-[12px] text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[18px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>{w.title}</h3>
                <p className="mt-2 text-[14px] text-slate">{w.does}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-3 text-[15px] text-ink">
            <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-hidden="true" />
            {siteConfig.promise}
          </p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page">
          <SectionHead kicker="90 days" title="How the" accent="90 days go." />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {plan.map(([t, b], i) => (
              <li key={t} className={`rounded-card p-6 ${i === 3 ? "bg-blue text-white shadow-blue" : "border border-white/80 bg-white/80 shadow-float"}`}>
                <span className={`font-mono text-[12px] ${i === 3 ? "text-white/70" : "text-blue"}`}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={`mt-3 text-[22px] font-semibold ${i === 3 ? "text-white" : "text-ink"}`} style={{ letterSpacing: "-0.03em" }}>{t}</h3>
                <p className={`mt-2 text-[15px] ${i === 3 ? "text-white/80" : "text-slate"}`}>{b}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[14px] text-slate">
            <Todo>TODO: confirm how the 90 days split between these four stages</Todo>
          </p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page">
          <SectionHead kicker="Pick one" title="Which workflow" accent="first?" />
          <div className="mt-12">
            <WorkflowGallery />
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Questions" title="About the" accent="Studio." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={regionFaqs} />
          </div>
        </div>
      </section>

      <CtaPanel title="Pick the workflow." accent="We build it in 90 days." body="Tell us where your team's hours go. We will tell you which workflow to build first and what it costs." cta="Start a workflow" note="We reply within 24 hours." />
    </>
  );
}
