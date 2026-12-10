import React from "react";
import { founderOffer as o } from "@config/offer";
import { siteConfig } from "@config/site";
import { getFAQSchema } from "@lib/schema";
import { Pill, PrimaryCta, SecondaryCta, SectionHead, CtaPanel } from "@/components/Blocks";
import { StackReport, WorkflowBoard, Window } from "@/components/Mocks";
import { Ticks } from "@/components/Icons";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Countdown } from "@/components/Countdown";

export const founderOfferInfo = () => ({
  title: "Astonto Founder Offer: Audit + First Workflow, £1,000",
  description: `20 slots for UK accounting and bookkeeping firms. Find the money wasted on software and AI, and get your first workflow fixed, for ${o.total} in total. Pay by ${o.deadlineLabel}.`,
  path: "/",
});

const audit = [
  "Every subscription, seat, renewal date and AI tool, in one table",
  "The waste in pounds a year: duplicate tools, unused seats, AI spend nobody owns",
  "Keep, cut or merge for every tool, with the saving next to each cut",
  "A map of the hand-offs your staff do by hand, in hours a week",
  "A 30-minute call to walk you through it and agree the first fix",
];

const firstWorkflow = [
  "One small workflow with fixed scope, agreed in writing first",
  "Built as rules that run the same way every time",
  "Run alongside your team before anything switches over",
  "Your staff approve anything that touches money or clients",
];

const timeline = [
  ["December", `Book a 20-minute call. If it fits, pay ${o.audit} by ${o.deadlineLabel} to hold your slot.`],
  [o.auditDelivery, "Your audit. A short intake only, because it is self-assessment season. Report and walkthrough within the month."],
  ["After your audit", `We build your first workflow, in the order slots were sold, and run it next to your team. You pay the ${o.balance} balance when it goes live.`],
  ["Then", "Stop there, or have us run, monitor and improve it for a monthly fee agreed before go-live."],
];

const principles = [
  ["Rules do the work", "Invoices, reminders, chasing and records run as fixed rules. Same input, same output, every time."],
  ["AI stays at the edge", "It reads messy emails and documents and drafts replies. It does not decide."],
  ["Your staff approve", "No payment, refund, quote or client message goes out without a person saying yes."],
  ["It asks, it never guesses", "If the system does not understand something, it stops and asks."],
  ["You can pause it", "Every system has a pause your team can use at any time, without calling us."],
];

const faqs = [
  {
    question: "What counts as a small first workflow?",
    answer: "One workflow with named inputs and outputs, agreed in writing before work starts. For example chasing clients for records, or client onboarding. Bigger builds are quoted separately.",
  },
  {
    question: "Why pay in December for an audit in January?",
    answer: `There are ${o.slots} slots so that one person can deliver every audit properly. Paying by ${o.deadlineLabel} holds your slot. Audits run in weekly batches through January.`,
  },
  {
    question: "What if the audit finds nothing worth cutting?",
    answer: "Then the report says so plainly. You still get the map of manual work, which is where the first workflow comes from.",
  },
  {
    question: "Will AI contact our clients on its own?",
    answer: "No. AI reads and drafts. Someone on your team approves anything that touches money or clients, and every step is logged.",
  },
  {
    question: "What happens after 31 December?",
    answer: `The offer closes and unsold slots do not carry over. The audit goes back to its standard price of ${o.standardAudit}.`,
  },
  {
    question: "We are not an accounting firm. Can we take it?",
    answer: "Not this offer. It is for accounting and bookkeeping firms only. Get in touch and we will tell you about the standard audit.",
  },
];

function OfferCard() {
  return (
    <div className="relative">
      <Window url="astonto.com/founder-offer" badge={`${o.slots} slots`}>
        <div className="p-6">
          <p className="mono">Founder Offer · accounting firms only</p>
          <dl className="mt-5 divide-y divide-line/70 rounded-2xl border border-line/70">
            {[
              ["AI Spend Audit", `Paid by ${o.deadlineLabel}, delivered ${o.auditDelivery}`, o.audit],
              ["First workflow", "Small, fixed scope. Paid when it goes live", o.balance],
            ].map(([k, sub, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 px-5 py-4">
                <dt>
                  <span className="block text-[16px] font-semibold text-ink">{k}</span>
                  <span className="block text-[13px] text-slate">{sub}</span>
                </dt>
                <dd className="font-mono text-[15px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-center gap-2 text-[14px] text-go">
            <span className="h-2 w-2 rounded-full bg-go-dot" aria-hidden="true" />
            The audit fee is credited in full against the workflow
          </p>
          <div className="mt-6 flex items-end justify-between gap-4 border-t border-line/70 pt-5">
            <div>
              <p className="mono">In total</p>
              <p className="mt-1 text-[56px] font-semibold leading-[1.1] text-ink" style={{ letterSpacing: "-0.05em" }}>{o.total}</p>
            </div>
            <p className="pb-1 text-right text-[13px] text-slate">
              Audit alone, after the offer:
              <br />
              <span className="font-mono text-ink line-through decoration-cut">{o.standardAudit}</span>
            </p>
          </div>
        </div>
      </Window>
      <div className="float-y relative mx-4 -mt-4 inline-block rounded-2xl border border-white/80 bg-white px-4 py-3 shadow-lift sm:-ml-6">
        <p className="font-mono text-[11px] text-slate">Offer ends {o.deadlineLabel}</p>
        <Countdown deadline={o.deadline} className="mt-0.5 block text-[14px] font-semibold text-ink" />
      </div>
    </div>
  );
}

export function FounderOfferView() {
  return (
    <>
      <JsonLd data={getFAQSchema(faqs)} />

      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="page relative grid gap-16 pb-24 pt-10 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="rise relative z-10 lg:col-span-6">
            <Pill>Founder Offer · {o.slots} slots · ends {o.deadlineLabel}</Pill>
            <h1 className="h1 mt-6">
              Find the waste. Fix one workflow.
              <br />
              <span className="accent">{o.total} in total.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">
              For UK accounting and bookkeeping firms. We find the money you waste on software and AI, map the hours your
              staff lose to manual work, then fix your first workflow.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCta>Claim a founder slot</PrimaryCta>
              <SecondaryCta href="#how-it-works">How it works</SecondaryCta>
            </div>
            <p className="mt-8 text-[14px] text-slate">
              {o.audit} now, credited in full. {o.balance} when your workflow goes live. Payment must clear by {o.deadlineLabel}.
            </p>
          </div>
          <div className="rise lg:col-span-6" style={{ animationDelay: "150ms" }}>
            <OfferCard />
          </div>
        </div>
      </section>

      <section aria-label="The offer in short" className="page">
        <dl className="grid grid-cols-2 overflow-hidden rounded-card border border-white/80 bg-white/70 shadow-float lg:grid-cols-4">
          {[
            [o.total, "Audit and first workflow, in total"],
            [String(o.slots), "Slots, accounting firms only"],
            ["31 Dec", "Your payment must clear"],
            ["Jan 2027", "Audits delivered"],
          ].map(([v, l], i) => (
            <div key={l} className={`p-6 ${i % 2 === 1 ? "border-l border-line/70" : ""} ${i > 1 ? "border-t border-line/70 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="sr-only">{l}</dt>
              <dd>
                <span className="block text-[40px] font-semibold leading-none text-ink" style={{ letterSpacing: "-0.05em" }}>{v}</span>
                <span className="mt-2 block text-[14px] text-slate">{l}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="what-you-get" className="section scroll-mt-24">
        <div className="page">
          <SectionHead kicker="What you get" title="An audit with your numbers," accent="then one fix." />
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="h3">1. The AI Spend Audit</h3>
              <p className="mt-2 text-[16px] text-slate">Delivered in {o.auditDelivery}. {o.audit}, credited in full.</p>
              <Ticks className="mt-6" items={audit} />
            </div>
            <StackReport region="uk" />
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="min-w-0 lg:order-2">
              <h3 className="h3">2. Your first workflow</h3>
              <p className="mt-2 text-[16px] text-slate">Built after your audit. {o.balance} balance when it goes live.</p>
              <Ticks className="mt-6" items={firstWorkflow} />
            </div>
            <div className="min-w-0 overflow-x-auto lg:order-1">
              <WorkflowBoard />
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section scroll-mt-24 pt-0">
        <div className="page">
          <SectionHead kicker="How it works" title="Pay in December." accent="Start in January." />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map(([when, what], i) => (
              <li key={when} className={`rounded-card p-6 ${i === 0 ? "bg-blue text-white shadow-blue" : "border border-white/80 bg-white/80 shadow-float"}`}>
                <span className={`font-mono text-[12px] ${i === 0 ? "text-white/70" : "text-blue"}`}>Step {i + 1}</span>
                <h3 className={`mt-3 text-[22px] font-semibold ${i === 0 ? "text-white" : "text-ink"}`} style={{ letterSpacing: "-0.03em" }}>{when}</h3>
                <p className={`mt-2 text-[15px] ${i === 0 ? "text-white/80" : "text-slate"}`}>{what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page">
          <div className="rounded-[28px] bg-ink p-8 text-white md:p-14">
            <p className="font-mono text-[12px] text-blue-tint">How we build it</p>
            <h2 className="mt-4 max-w-2xl text-[36px] font-semibold leading-[1.02] md:text-[52px]" style={{ letterSpacing: "-0.05em" }}>
              No guessing in your core work. <span className="font-serif font-normal italic text-blue-tint">You stay in charge.</span>
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {principles.map(([t, b]) => (
                <li key={t} className="border-t border-white/15 pt-4">
                  <h3 className="text-[17px] font-semibold">{t}</h3>
                  <p className="mt-2 text-[14px] text-white/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="terms" className="section scroll-mt-24 pt-0">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="The terms" title="Plain" accent="and short." />
          </div>
          <ul className="space-y-3 text-[16px] text-ink lg:col-span-8">
            {[
              "Accounting and bookkeeping firms only, ideally 15 to 50 staff.",
              `${o.slots} slots in total. When they are gone, the offer closes.`,
              `${o.audit} for the audit, paid and cleared by ${o.deadlineLabel}.`,
              `The ${o.audit} is credited in full against your first workflow. The ${o.balance} balance is due when it goes live.`,
              "The first workflow is one small workflow with fixed scope, agreed in writing before work starts.",
              `Audits are delivered in ${o.auditDelivery}. First workflows follow in the order slots were sold.`,
              `After ${o.deadlineLabel}, or once the slots are gone, the audit is ${o.standardAudit}.`,
            ].map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl border border-white/80 bg-white/80 px-5 py-4 shadow-float">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Questions" title="Before you" accent="claim a slot." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaPanel
        title={`${o.slots} slots.`}
        accent={`Until ${o.deadlineLabel}.`}
        body={`Book a 20-minute call. If your firm fits, pay ${o.audit} by ${o.deadlineLabel} and your audit starts in January.`}
        cta="Claim a founder slot"
        note={`Or call ${siteConfig.contact.telephone}. We reply within 24 hours.`}
      />
    </>
  );
}
