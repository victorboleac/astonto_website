import React from "react";
import type { Region } from "@config/pricing";
import { siteConfig } from "@config/site";
import { getFAQSchema } from "@lib/schema";
import { audience, facts, homeFaqs, services } from "@content/site";
import { HeroVisual } from "@/components/HeroVisual";
import { ServiceTabs } from "@/components/ServiceTabs";
import { WorkflowGallery, ToolGrid, PricingCards } from "@/components/Sections";
import { SectionHead, Pill, PrimaryCta, SecondaryCta, CtaPanel, TextLink } from "@/components/Blocks";
import { Ticks } from "@/components/Icons";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

export const homeInfo = (_region: Region) => ({
  title: "Astonto — Stack audits and AI workflows for accounting firms",
  description: siteConfig.description,
  path: "/",
});

export function HomeView({ region }: { region: Region }) {
  return (
    <>
      <JsonLd data={getFAQSchema(homeFaqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="page relative grid gap-16 pb-24 pt-10 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="rise relative z-10 lg:col-span-6">
            <Pill>For UK accounting and bookkeeping firms</Pill>
            <h1 className="h1 mt-6">
              Shrink the stack.
              <br />
              <span className="accent">Automate the rest.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">
              Astonto audits what your firm pays for, removes the tools that overlap and rebuilds the work in a cheaper
              stack. Then we build one workflow, like client onboarding, in 90 days.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCta />
              <SecondaryCta href="#services">See the two services</SecondaryCta>
            </div>
            <p className="mt-8 flex items-center gap-3 text-[14px] text-slate">
              <span className="flex -space-x-1" aria-hidden="true">
                <span className="h-5 w-5 rounded-md border-2 border-mist bg-ink" />
                <span className="h-5 w-5 rounded-md border-2 border-mist bg-blue" />
                <span className="h-5 w-5 rounded-md border-2 border-mist bg-go-dot" />
              </span>
              {audience[region].line}
            </p>
          </div>
          <div className="rise lg:col-span-6" style={{ animationDelay: "150ms" }}>
            <HeroVisual region={region} />
          </div>
        </div>
      </section>

      {/* Facts bar */}
      <section aria-label="The offer in numbers" className="page">
        <dl className="grid grid-cols-2 overflow-hidden rounded-card border border-white/80 bg-white/70 shadow-float lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} className={`p-6 ${i % 2 === 1 ? "border-l border-line/70" : ""} ${i > 1 ? "border-t border-line/70 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block text-[44px] font-semibold leading-none text-ink" style={{ letterSpacing: "-0.05em" }}>{f.value}</span>
                <span className="mt-2 block text-[14px] text-slate">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section id="services" className="section scroll-mt-24">
        <div className="page">
          <SectionHead
            kicker="What we do"
            title="Two services,"
            accent="one bill"
            after="that goes down."
            lead="Most firms pay for more software than they use, and still do the work by hand. We fix both, in that order."
          />
          <div className="mt-14">
            <ServiceTabs region={region} />
          </div>
        </div>
      </section>

      {/* Workflows */}
      <section className="section pt-0">
        <div className="page">
          <SectionHead
            kicker="Implementation Studio"
            title="One workflow,"
            accent="built in 90 days."
            lead="The work of an accounting firm runs from onboarding to the monthly report. Pick the step that costs your team the most hours and we build it."
          />
          <div className="mt-12">
            <WorkflowGallery />
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section pt-0">
        <div className="page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHead kicker="Stack Shrinker" title="Keep the tools" accent="you actually use." />
            <p className="lead mt-5">
              We list every subscription, seat and AI tool your firm pays for, find the ones that do the same job, and
              move the work into the cheaper set. Nothing is switched off until its replacement works.
            </p>
            <Ticks
              className="mt-6"
              items={["Every tool, seat and AI subscription in one list", "Overlaps and unused seats marked", "Work moved before anything is cancelled"]}
            />
            <pre className="mt-8 overflow-x-auto rounded-2xl bg-ink p-5 font-mono text-[13px] leading-relaxed text-white/80">
              <code>
                <span className="text-blue-tint">monthly_report</span>(firm){"\n"}
                {"  "}.what_you_run(){"\n"}
                {"  "}.what_it_costs(){"\n"}
                {"  "}.<span className="text-go-dot">what_to_remove</span>()
              </code>
            </pre>
            <div className="mt-6">
              <TextLink href={services.shrinker.href}>How the audit works</TextLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ToolGrid />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section pt-0">
        <div className="page">
          <SectionHead
            center
            kicker="Pricing"
            title="Pay for the work,"
            accent="not per seat."
            lead="Start with the audit, or go straight to a workflow. Prices are fixed before we start."
          />
          <div className="mt-16">
            <PricingCards region={region} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section pt-4">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Questions" title="Before you" accent="book." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaPanel
        title="Find out what your stack"
        accent="really costs."
        body="Book a spend audit. We list everything your firm pays for, show what overlaps and what to remove, and tell you which workflow to build first."
        note="We reply within 24 hours."
      />
    </>
  );
}
