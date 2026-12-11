import React from "react";
import { founderOffer as o } from "@config/offer";
import { siteConfig } from "@config/site";
import { getFAQSchema } from "@lib/schema";
import { Pill, PrimaryCta, SecondaryCta, SectionHead, CtaPanel } from "@/components/Blocks";
import { Window } from "@/components/Mocks";
import { Ticks } from "@/components/Icons";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Countdown } from "@/components/Countdown";

export const founderOfferInfo = () => ({
  title: "Astonto Founder Offer: Audit + First Workflow, £1,000",
  description: `20 slots for UK accounting and bookkeeping firms. Find the money wasted on software and AI, and get your first workflow fixed, for ${o.total} in total. Pay by ${o.deadlineLabel}.`,
  path: "/",
});

const auditSoftware = [
  "Every subscription, seat, renewal date and AI tool, in one table",
  "What each tool is actually used for, and by whom",
  "Keep, cut or replace for every tool, with the saving next to each one",
];

const auditManual = [
  "Every job your team does by hand: chasing, re-typing, copying between systems",
  "How many hours a week each one takes, and what that costs",
];

const auditOutcome = [
  "What to cancel and what you save a year",
  "Which part of a cut tool you still need",
  "Which manual job to fix first",
  "A 30-minute call to walk you through it",
];

const firstWorkflow = [
  "The part of a cut tool you still need, rebuilt as a workflow, so the subscription can go",
  "Or the manual job the audit priced highest, if that saves you more",
  "Fixed scope, agreed in writing before work starts",
  "Run alongside your team before anything switches over. Your staff approve anything that touches money or clients",
];

const timeline = [
  ["December", `Book a 20-minute call. If it fits, pay ${o.audit} by ${o.deadlineLabel} to hold your slot.`],
  [o.auditDelivery, "Your audit. A short intake only, because it is self-assessment season. Report and walkthrough within the month."],
  ["After your audit", `We build your first workflow, in the order slots were sold: the part of a cut tool you still need, or your costliest manual job. You pay the ${o.balance} balance when it goes live.`],
  ["Then", "Stop there, or have us run, monitor and improve it for a monthly fee agreed before go-live."],
];

const pains = [
  {
    title: "You pay for tools that do the same job",
    body: "Two e-signature tools. A client portal built into software you already pay for. Seats for people who left last year. Each one renews on its own.",
  },
  {
    title: "AI bills nobody owns",
    body: "AI subscriptions added one seat at a time, on different cards, by different people. Nobody checks who uses them or what they replace.",
  },
  {
    title: "Your team still chases and copies by hand",
    body: "Chasing clients for records, re-typing data from one system into another, building the same report every month. Skilled people doing clerical work.",
  },
];

const costs = [
  ["Renewals nobody decided", "Subscriptions roll over every month and every year. Nothing gets cut unless someone sits down and goes through every one."],
  ["Hours you cannot bill", "In self-assessment season every hour spent chasing missing records is an hour not spent on client work."],
  ["Fixes you cannot see inside", "The answer on offer is often an AI agent that acts on its own. That is one more tool to pay for, and one more thing to watch."],
];

/** Social proof. A slot with no content shows as a dashed placeholder in the local preview and is left out of the live site. */
const proofSlots: { label: string; hint: string; content: React.ReactNode | null }[] = [
  {
    label: "Founder note",
    hint: "Victor's photo and two lines in his own words. Draft to approve: \"I started Astonto because small firms get sold tools they cannot control. I take 20 firms, I do every audit myself, and nothing goes live until your team has seen it run.\"",
    content: null,
  },
  {
    label: "Client quote",
    hint: "First founder client, named only with their permission. Fill after the January audits.",
    content: null,
  },
  {
    label: "Result from a real audit",
    hint: "One real figure from a delivered audit, such as the yearly waste found. Fill after the January audits.",
    content: null,
  },
  {
    label: "Watch it being built",
    hint: "Link to the YouTube episode that shows an audit or a build, once it is published.",
    content: null,
  },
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
    question: "What is the first workflow, exactly?",
    answer: "Most tools you cut were bought for one or two features. The first workflow rebuilds the part you still need, so you can cancel the subscription. If the audit shows a manual job costs you more, such as chasing clients for records, we fix that instead. Either way it is one workflow with fixed scope, agreed in writing. Bigger builds are quoted separately.",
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

const decision = {
  cut: "bg-cut-soft text-cut",
  replace: "bg-blue-soft text-blue",
  keep: "bg-go-soft text-go",
  fix: "bg-amber-tint text-amber",
  next: "bg-panel text-slate",
};

/** The audit outcome, as a mock-up. Example figures, labelled as such. */
function AuditOutcome() {
  const software: [string, string, keyof typeof decision, string][] = [
    ["Practice management", "Core system, used daily", "keep", "Keep"],
    ["E-signature, tool B", "Same job as tool A", "cut", "Cut"],
    ["Client portal", "Only used to request documents", "replace", "Replace"],
    ["AI assistant seats", "7 of 12 seats unused", "cut", "Cut 7"],
  ];
  const manual: [string, string, keyof typeof decision, string][] = [
    ["Chasing clients for records", "9 hours a week", "fix", "Fix first"],
    ["Re-typing bank data", "4 hours a week", "next", "Next"],
  ];
  const Row = ({ r }: { r: [string, string, keyof typeof decision, string] }) => (
    <li className="flex items-center justify-between gap-3 px-4 py-3">
      <span className="min-w-0">
        <span className="block truncate text-[14px] font-semibold text-ink">{r[0]}</span>
        <span className="block truncate text-[12px] text-slate">{r[1]}</span>
      </span>
      <span className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] ${decision[r[2]]}`}>{r[3]}</span>
    </li>
  );
  return (
    <Window url="astonto.com/audit/outcome" badge="Example figures">
      <div className="p-5">
        <p className="mono">Audit outcome</p>
        <p className="mt-1 text-[19px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>What to cut, replace and fix</p>
        <p className="mt-5 font-mono text-[11px] text-slate">Software</p>
        <ul className="mt-2 divide-y divide-line/70 rounded-xl border border-line/70">
          {software.map((r) => <Row key={r[0]} r={r} />)}
        </ul>
        <p className="mt-5 font-mono text-[11px] text-slate">Manual work</p>
        <ul className="mt-2 divide-y divide-line/70 rounded-xl border border-line/70">
          {manual.map((r) => <Row key={r[0]} r={r} />)}
        </ul>
        <div className="mt-5 grid grid-cols-3 gap-2 text-[12px]">
          {[["Tools to cancel", "2"], ["Seats to cut", "7"], ["Hours back a week", "9"]].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-panel p-3">
              <p className="font-mono text-[10px] text-slate">{k}</p>
              <p className="mt-1 text-[18px] font-semibold text-ink">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

/** Cut a tool, keep the one feature you used, as a workflow. Example, labelled as such. */
function ReplaceExample() {
  const steps = ["Document list sent to the client", "Reminders on the days you set", "Files filed to the client record", "Your team sees what is still missing"];
  return (
    <Window url="astonto.com/workflow/document-requests" badge="Example">
      <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto_1.3fr] sm:items-center">
        <div className="rounded-xl border border-line/70 p-4">
          <p className="font-mono text-[11px] text-cut">Cancelled</p>
          <p className="mt-1 text-[16px] font-semibold text-ink line-through decoration-cut">Client portal</p>
          <p className="mt-1 text-[12px] text-slate">Paid for in full. Only used to request documents.</p>
        </div>
        <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-blue text-white" aria-hidden="true">
          <svg className="h-3.5 w-3.5 rotate-90 sm:rotate-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <div className="rounded-xl border border-blue-tint bg-blue-soft/50 p-4">
          <p className="font-mono text-[11px] text-blue">Replaced with a workflow</p>
          <p className="mt-1 text-[16px] font-semibold text-ink">Document requests</p>
          <ol className="mt-3 space-y-1.5">
            {steps.map((st, i) => (
              <li key={st} className="flex gap-2 text-[12px] text-ink">
                <span className="font-mono text-blue">{i + 1}</span>
                {st}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Window>
  );
}

function OfferCard() {
  return (
    <div className="relative">
      <Window url="astonto.com/founder-offer" badge={`${o.slots} slots`}>
        <div className="p-6">
          <p className="mono">Founder Offer · accounting firms only</p>
          <dl className="mt-5 divide-y divide-line/70 rounded-2xl border border-line/70">
            {[
              ["Software and manual work audit", `Paid by ${o.deadlineLabel}, delivered ${o.auditDelivery}`, o.audit],
              ["First workflow", "Replaces what you cut. Paid when it goes live", o.balance],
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

function ProofSlot({ label, hint, content }: { label: string; hint: string; content: React.ReactNode | null }) {
  if (content) return <div className="rounded-card border border-white/80 bg-white/80 p-6 shadow-float">{content}</div>;
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="rounded-card border-2 border-dashed border-line-strong p-6">
      <p className="font-mono text-[11px] uppercase text-amber" style={{ letterSpacing: "0.08em" }}>Slot · {label}</p>
      <p className="mt-2 text-[14px] text-slate">{hint}</p>
    </div>
  );
}

export function FounderOfferView() {
  const showProof = process.env.NODE_ENV !== "production" || proofSlots.some((s) => s.content);
  return (
    <>
      <JsonLd data={getFAQSchema(faqs)} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="page relative grid gap-16 pb-24 pt-10 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="rise relative z-10 lg:col-span-7">
            <Pill>For UK accounting firms · Founder Offer · ends {o.deadlineLabel}</Pill>
            <h1 className="h1 mt-6">
              Paying for software you hardly use?
              <br />
              <span className="accent">We&apos;ll find it and fix it.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">
              We audit every tool you pay for and every job your team does by hand. You get a clear outcome: what to cut,
              and the part you still need, replaced with a workflow built for your firm. {o.total} in total.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCta>Claim a founder slot</PrimaryCta>
              <SecondaryCta href="#offer">See the offer</SecondaryCta>
            </div>
            <p className="mt-8 text-[14px] text-slate">
              {o.audit} now, credited in full. {o.balance} when your workflow goes live. Payment must clear by {o.deadlineLabel}.
            </p>
          </div>
          <div className="rise lg:col-span-5" style={{ animationDelay: "150ms" }}>
            <OfferCard />
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="section scroll-mt-24 pt-4">
        <div className="page">
          <SectionHead kicker="The problem" title="Three places" accent="the money leaks." />
          <ol className="mt-12 grid gap-5 lg:grid-cols-3">
            {pains.map((p, i) => (
              <li key={p.title} className="rounded-card border border-white/80 bg-white/80 p-7 shadow-float">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cut-soft font-mono text-[13px] text-cut">{i + 1}</span>
                <h3 className="mt-5 text-[22px] font-semibold leading-tight text-ink" style={{ letterSpacing: "-0.03em" }}>{p.title}</h3>
                <p className="mt-3 text-[15px] text-slate">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AGITATE */}
      <section className="section pt-0">
        <div className="page">
          <div className="rounded-[28px] bg-ink p-8 text-white md:p-14">
            <p className="font-mono text-[12px] text-blue-tint">Why it gets worse in January</p>
            <h2 className="mt-4 max-w-3xl text-[36px] font-semibold leading-[1.02] md:text-[52px]" style={{ letterSpacing: "-0.05em" }}>
              Nobody has time to fix it, <span className="font-serif font-normal italic text-blue-tint">so it keeps costing you.</span>
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {costs.map(([t, b]) => (
                <li key={t} className="border-t border-white/15 pt-5">
                  <h3 className="text-[19px] font-semibold">{t}</h3>
                  <p className="mt-2 text-[15px] text-white/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="what-you-get" className="section scroll-mt-24 pt-0">
        <div className="page">
          <SectionHead
            kicker="The solution"
            title="Audit everything."
            accent="Cut it, then replace it."
            lead="We audit your software and your manual work the same way: what it is, what it costs, what it is really used for. You get a clear outcome. Then we replace the part you still need with a workflow, so the tool can go."
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="min-w-0">
              <h3 className="h3">1. The audit: software and manual work</h3>
              <p className="mt-2 text-[16px] text-slate">Delivered in {o.auditDelivery}.</p>
              <p className="mt-6 font-mono text-[12px] text-blue">Your software</p>
              <Ticks className="mt-3" items={auditSoftware} />
              <p className="mt-6 font-mono text-[12px] text-blue">Your manual work</p>
              <Ticks className="mt-3" items={auditManual} />
              <p className="mt-6 font-mono text-[12px] text-blue">The outcome you get</p>
              <Ticks className="mt-3" items={auditOutcome} />
            </div>
            <div className="min-w-0">
              <AuditOutcome />
            </div>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="min-w-0 lg:order-2">
              <h3 className="h3">2. Your first workflow: replace what you cut</h3>
              <p className="mt-2 text-[16px] text-slate">Most tools are bought for one or two features. We keep those, as a workflow built for your firm, and the subscription goes.</p>
              <Ticks className="mt-6" items={firstWorkflow} />
            </div>
            <div className="min-w-0 lg:order-1">
              <ReplaceExample />
            </div>
          </div>
          <ul className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map(([t, b]) => (
              <li key={t} className="rounded-2xl border border-white/80 bg-white/70 p-5 shadow-float">
                <h3 className="text-[16px] font-semibold text-ink">{t}</h3>
                <p className="mt-2 text-[14px] text-slate">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      {showProof ? (
        <section id="proof" className="section scroll-mt-24 pt-0">
          <div className="page">
            <SectionHead kicker="Who you are dealing with" title="A small firm," accent="on the record." />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {proofSlots.map((slot) => (
                <ProofSlot key={slot.label} {...slot} />
              ))}
            </div>
            <p className="mt-6 text-[15px] text-slate">
              {siteConfig.legalName}, company number {siteConfig.companyNumber}, registered in {siteConfig.registeredIn}.{" "}
              {siteConfig.address.fullAddress}.
            </p>
          </div>
        </section>
      ) : null}

      {/* OFFER */}
      <section id="offer" className="section scroll-mt-24 pt-0">
        <div className="page">
          <SectionHead kicker="The offer" title="Pay in December." accent="Start in January." lead={`${o.slots} slots for accounting and bookkeeping firms. ${o.total} in total for the audit and your first workflow.`} />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map(([when, what], i) => (
              <li key={when} className={`rounded-card p-6 ${i === 0 ? "bg-blue text-white shadow-blue" : "border border-white/80 bg-white/80 shadow-float"}`}>
                <span className={`font-mono text-[12px] ${i === 0 ? "text-white/70" : "text-blue"}`}>Step {i + 1}</span>
                <h3 className={`mt-3 text-[22px] font-semibold ${i === 0 ? "text-white" : "text-ink"}`} style={{ letterSpacing: "-0.03em" }}>{when}</h3>
                <p className={`mt-2 text-[15px] ${i === 0 ? "text-white/80" : "text-slate"}`}>{what}</p>
              </li>
            ))}
          </ol>

          <div id="terms" className="mt-16 grid scroll-mt-24 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="h3">The terms</h3>
              <p className="mt-2 text-[16px] text-slate">Plain and short.</p>
              <div className="mt-6">
                <PrimaryCta>Claim a founder slot</PrimaryCta>
              </div>
              <Countdown deadline={o.deadline} className="mt-4 block font-mono text-[13px] text-slate" />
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
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section scroll-mt-24 pt-0">
        <div className="page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Questions" title="Before you" accent="claim a slot." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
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
