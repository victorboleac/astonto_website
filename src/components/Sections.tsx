import React from "react";
import Link from "next/link";
import { CTA, offer as o } from "@config/offer";
import { siteConfig } from "@config/site";
import { faqsFor, accountants, constructionRecruitment, type LandingContent } from "@content/pages";
import { Photo } from "@/components/Photo";
import { BookingForm } from "@/components/BookingForm";

export function BookButton({ className = "" }: { className?: string }) {
  return (
    <a href="#book" className={`btn ${className}`}>
      {CTA}
    </a>
  );
}

export function Hero({ page }: { page: LandingContent }) {
  return (
    <section className="page grid gap-10 pb-14 pt-8 md:pt-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14 lg:pb-20">
      <div>
        <p className="text-[15px] font-semibold text-blue">{page.eyebrow}</p>
        <h1 className="h1 mt-4">{page.headline}</h1>
        <p className="lead mt-5 max-w-[56ch]">{page.sub}</p>
        <BookButton className="mt-7 w-full sm:w-auto" />
        <p className="mt-5 text-[16px] font-medium">{page.trust}</p>
      </div>
      <Photo slot={page.hero} sizes="(min-width: 1024px) 520px, 100vw" priority />
    </section>
  );
}

/** Set out like a statement of account: what you pay, when, and what it adds up to. */
export function Offer() {
  const lines = [
    ["Audit", `Paid and cleared by ${o.deadline}. Delivered in ${o.auditDelivery}, in weekly batches.`, o.audit],
    ["Your first workflow", `The audit fee is credited in full. You pay the balance when the workflow starts.`, o.balance],
  ];
  return (
    <section id="offer" className="on-dark bg-ink text-white">
      <div className="page section grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 className="h2">The founder offer: {o.slots} slots</h2>
          <p className="mt-5 max-w-[46ch] text-[18px] text-white/80">
            An audit of your software, AI tools and manual work, then one job from it fixed for you.
          </p>
          <p className="mt-5 max-w-[46ch] text-[18px] text-white/80">
            After {o.deadline}, or once the {o.slots} slots are gone, the audit is {o.standardAudit}.
          </p>
        </div>
        <div className="rounded-md bg-white p-6 text-ink md:p-8">
          <dl>
            {lines.map(([name, detail, price]) => (
              <div key={name} className="flex items-start justify-between gap-6 border-b border-line py-5 first:pt-0">
                <dt>
                  <span className="h3 block">{name}</span>
                  <span className="mt-1 block text-[16px] text-slate">{detail}</span>
                </dt>
                <dd className="text-[22px] font-semibold tabular-nums">{price}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 pt-5">
              <dt className="h3">Total, audit and first workflow</dt>
              <dd className="text-[34px] font-semibold tabular-nums" style={{ letterSpacing: "-0.03em" }}>{o.total}</dd>
            </div>
          </dl>
          <p className="mt-6 border-t border-line pt-5 text-[16px] text-slate">
            One workflow means one named job from the audit, built for the tools you already use, with a person approving
            money and customer-facing steps. Work beyond that job is quoted separately.
          </p>
          <BookButton className="mt-6 w-full" />
        </div>
      </div>
    </section>
  );
}

export function WhoItIsFor() {
  return (
    <section className="page section">
      <h2 className="h2">Who it is for</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {[
          { page: constructionRecruitment, name: "Construction recruitment agencies", text: "Documents, availability, CVs and timesheets handled by hand, and job boards paid for twice." },
          { page: accountants, name: "Accounting and bookkeeping firms", text: "Tools that overlap, client records chased by email, and the same data copied between systems." },
        ].map(({ page, name, text }) => (
          <Link key={page.path} href={page.path} className="group block rounded-md border border-line-strong p-6 transition-colors hover:border-blue md:p-8">
            <h3 className="h3 text-blue underline underline-offset-4 group-hover:text-blue-deep">{name}</h3>
            <p className="mt-3 text-slate">{text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Pains({ page }: { page: LandingContent }) {
  if (!page.pains) return null;
  return (
    <section className="bg-panel">
      <div className="page section grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="h2">{page.pains.heading}</h2>
          <p className="lead mt-5 max-w-[44ch]">{page.pains.lead}</p>
        </div>
        <ul>
          {page.pains.items.map((item) => (
            <li key={item} className="border-b border-line-strong/50 py-4 text-[19px] font-medium leading-snug first:pt-0 last:border-0 md:text-[21px]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Fixes({ page }: { page: LandingContent }) {
  if (!page.fixes) return null;
  return (
    <section className="page section">
      <h2 className="h2">{page.fixes.heading}</h2>
      <p className="lead mt-4 max-w-[56ch]">{page.fixes.lead}</p>
      <dl className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-2">
        {page.fixes.items.map((f) => (
          <div key={f.name} className="border-t-2 border-ink pt-4">
            <dt className="h3">{f.name}</dt>
            <dd className="mt-2 text-slate">{f.does}</dd>
          </div>
        ))}
      </dl>
      <BookButton className="mt-10 w-full sm:w-auto" />
    </section>
  );
}

export function HowItWorks({ page }: { page: LandingContent }) {
  const steps = [
    ["Audit", page.january],
    ["First fix built", `You pick one named job from the audit. We build it for the tools you already use, in slot order, running into ${o.workflowsUntil}.`],
    ["Human approval", page.approval],
  ];
  return (
    <section className="page section">
      <h2 className="h2">How it works</h2>
      <p className="lead mt-4 max-w-[56ch]">It starts with a 15-minute call about the manual job that hurts most. Then there are three steps.</p>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map(([name, text], i) => (
          <li key={name}>
            <span className="text-[17px] font-semibold text-blue">Step {i + 1}</span>
            <h3 className="h3 mt-1">{name}</h3>
            <p className="mt-2 text-slate">{text}</p>
          </li>
        ))}
      </ol>
      <Photo slot={page.work} sizes="(min-width: 1160px) 1096px, 100vw" className="mt-12" />
      {page.niche ? null : <BookButton className="mt-10 w-full sm:w-auto" />}
    </section>
  );
}

export function WontDo({ page }: { page: LandingContent }) {
  return (
    <section className="bg-panel">
      <div className="page section grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="h2">What Astonto will not do</h2>
        <ul className="space-y-4">
          {page.wont.map((item) => (
            <li key={item} className="flex gap-4 text-[18px] leading-snug">
              <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-cut" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Native disclosure: works by keyboard and without JavaScript. */
export function Faq({ page }: { page: LandingContent }) {
  return (
    <section id="faq" className="page section grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <h2 className="h2">Straight answers</h2>
      <div className="border-t border-line-strong/50">
        {faqsFor(page).map((f) => (
          <details key={f.question} className="group border-b border-line-strong/50">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
              <h3>{f.question}</h3>
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-blue transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6l5 5 5-5" />
              </svg>
            </summary>
            <p className="max-w-[62ch] pb-6 text-slate">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Book({ page }: { page: LandingContent }) {
  return (
    <section id="book" className="border-t border-line bg-panel">
      <div className="page section grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="h2">{CTA}</h2>
          <p className="lead mt-5">{siteConfig.founder.name} runs Astonto. {siteConfig.founder.firstName} is a software developer based in London.</p>
          <ul className="mt-6 space-y-2 text-[18px]">
            <li>We talk about the manual job you name in the form.</li>
            <li>15 minutes, no pitch deck.</li>
            <li>No obligation.</li>
            <li>Your slot is held only once Victor confirms it.</li>
          </ul>
        </div>
        <BookingForm page={page.path} niche={page.niche} example={page.jobExample} />
      </div>
    </section>
  );
}
