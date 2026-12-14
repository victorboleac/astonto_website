import React from "react";
import Link from "next/link";
import { CTA, offer as o } from "@config/offer";
import { images } from "@config/images";
import { siteConfig } from "@config/site";
import { faqsFor, accountants, constructionRecruitment, sentences, type LandingContent } from "@content/pages";
import { Backdrop, Photo } from "@/components/Photo";
import { HeroPaper } from "@/components/paper/HeroPaper";
import { BookingForm } from "@/components/BookingForm";
import { ActorTag, Story } from "@/components/Story";

export function BookButton({ className = "" }: { className?: string }) {
  return (
    <a href="#book" className={`btn ${className}`}>
      {CTA}
    </a>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-blue transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}

/** Runs a highlighter over the words that hurt. */
function marked(sentence: string) {
  return sentence.split(/(twice|by hand)/).map((part, i) => (i % 2 ? <mark key={part} className="marker">{part}</mark> : part));
}

/** What Astonto covers, in one glance. */
const covers = [
  ["Software", "Cut the tools you pay for twice"],
  ["Workflows", "Take a manual job off your team"],
  ["Technology", "Build only what you need"],
];

export function Hero({ page }: { page: LandingContent }) {
  return (
    <>
      <section className="relative overflow-hidden bg-mist">
        <HeroPaper niche={page.niche} />
        {/* On a phone the paper has its own room under the text. On a wide screen it stands beside it. */}
        <div className="page relative pb-[340px] pt-8 md:pt-14 lg:flex lg:min-h-[640px] lg:flex-col lg:justify-center lg:py-16">
          <div className="lg:max-w-[600px]">
            <p className="inline-block rounded-full bg-white px-3.5 py-1 text-[15px] font-semibold text-blue-deep">{page.eyebrow}</p>
            <h1 className="h1 mt-4">
              {/* One sentence per line, so "Stop" never hangs at the end of one. */}
              {sentences(page.headline).map((s) => (
                <span key={s} className="block">{marked(s)} </span>
              ))}
            </h1>
            <p className="lead mt-5 max-w-[56ch]">{page.sub}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#book" className="btn group gap-3">
                {CTA}
                <Arrow />
              </a>
              {/* Stays on this page, so booking is still the only place to go next. */}
              <a href="#examples" className="btn-quiet">See how it works</a>
            </div>
            <p className="mt-5 text-[16px] font-semibold">
              {o.audit} founder audit. {o.slots} slots, until <span className="whitespace-nowrap">{o.deadline}</span>.
            </p>
            <ul className="mt-1 flex flex-wrap gap-x-2 text-[16px] text-slate">
              {["No-obligation call", "No pitch deck", page.trust].map((t, n, all) => (
                <li key={t}>
                  {t}
                  {n < all.length - 1 && <span aria-hidden="true"> ·</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="border-t border-line">
        <dl className="page grid gap-3 py-6 md:grid-cols-3 md:gap-8 md:py-8">
          {covers.map(([name, text]) => (
            <div key={name} data-reveal className="flex gap-4 md:block">
              <dt className="w-[96px] shrink-0 font-semibold md:w-auto md:text-[20px]">{name}</dt>
              <dd className="text-slate">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

/** Set out like a statement of account: what you pay, when, and what it adds up to. */
export function Offer({ page }: { page: LandingContent }) {
  const lines = [
    ["Audit", `Paid and cleared by ${o.deadline}. Delivered in ${o.delivery}, in weekly batches.`, o.audit],
    ["Your first workflow", `The audit fee is credited in full. You pay the balance when the workflow starts. Delivered in ${o.delivery}, in the order slots are booked.`, o.balance],
  ];
  return (
    <section id="offer" className="relative isolate overflow-hidden bg-ink text-white">
      <Backdrop slot={page.offerPhoto} tone="dark" />
      <div className="page section grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 className="h2">Founder offer: {o.audit} audit, {o.slots} slots</h2>
          <p className="mt-5 max-w-[46ch] text-[18px] text-white/90">
            After {o.deadline}, or once the {o.slots} slots are gone, the audit is {o.standardAudit}.
          </p>
        </div>
        <div data-reveal className="rounded-md bg-white p-6 text-ink md:p-8">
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
          { page: constructionRecruitment, name: "Construction recruitment agencies", text: "Chasing CSCS cards, ringing round for availability, reformatting CVs and turning timesheets into invoices. See each one step by step." },
          { page: accountants, name: "Accounting and bookkeeping firms", text: "Collecting client records, onboarding new clients, chasing invoices and putting together reporting packs. See each one step by step." },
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
            <li key={item.name} data-reveal className="border-b border-line-strong/50 py-4 first:pt-0 last:border-0">
              <h3 className="h3">{item.name}</h3>
              <p className="mt-1 text-slate">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Homepage only: what the company does, in two parts. */
export function WhatWeDo({ page }: { page: LandingContent }) {
  return (
    <section className="bg-panel">
      <div className="page section">
        <h2 className="h2">{siteConfig.tagline}</h2>
        <p className="lead mt-4 max-w-[62ch]">
          {siteConfig.description}
        </p>
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="h3">1. {page.audit.heading}</h3>
            <p className="mt-2 text-slate">We go through what you pay for and how work moves through your firm. We look for:</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {[...page.audit.pay, ...page.audit.walk].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="h3">2. The first fix removes one manual job</h3>
            <p className="mt-2 text-slate">
              You choose one job from the audit, such as turning timesheets into invoices. We build a small system for it,
              around the tools you already have.
            </p>
            <p className="mt-3 text-slate">
              Each part does one thing, the same way every time. AI reads messy input, such as a photo or an email, and drafts
              messages. It does not make the decisions. Your team approves anything that touches money or a customer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The first job is told step by step as the reader scrolls. The others open on a tap. */
export function Fixes({ page }: { page: LandingContent }) {
  const [first, ...rest] = page.fixes.items;
  return (
    <section id="examples" className="page section">
      <div data-reveal>
        <h2 className="h2">{page.fixes.heading}</h2>
        <p className="lead mt-4 max-w-[62ch]">{page.fixes.lead}</p>
        <p className="mt-4 max-w-[70ch] text-[16px] text-slate">
          <strong className="text-ink">System</strong> is fixed rules that work the same way every time.{" "}
          <strong className="text-ink">AI</strong> only reads and drafts. <strong className="text-ink">You</strong> is a person at
          your firm.
        </p>
      </div>
      <h3 className="h3 mb-6 mt-10 md:text-[24px]">{first.name}</h3>
      <Story fix={first} />
      <div className="mt-12 border-t-2 border-ink">
        {rest.map((f) => (
          <details key={f.name} className="group border-b border-line-strong/50">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="h3">{f.name}</h3>
              <Chevron />
            </summary>
            <div className="grid gap-6 pb-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
              <ol className="space-y-4">
                {f.steps.map(([who, text]) => (
                  <li key={text} className="grid grid-cols-[72px_1fr] items-start gap-4">
                    <ActorTag who={who} />
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              {f.draft ? (
                <figure className="self-start rounded-md bg-panel p-5">
                  <figcaption className="text-[15px] font-semibold">Example of a message waiting for your approval</figcaption>
                  <blockquote className="mt-2 text-slate">{f.draft}</blockquote>
                </figure>
              ) : null}
            </div>
          </details>
        ))}
      </div>
      <p className="mt-5 max-w-[70ch] text-[16px] text-slate">
        These are examples of how a workflow is built, not client results. Yours follows the tools and rules you already have.
      </p>
      <BookButton className="mt-6 w-full sm:w-auto" />
    </section>
  );
}

export function AuditChecks({ page }: { page: LandingContent }) {
  return (
    <section className="bg-panel">
      <div className="page section">
        <h2 className="h2 max-w-[20ch]">{page.audit.heading}</h2>
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="h3">What you pay for</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {page.audit.pay.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="h3">Where the hours go</h3>
            <p className="mt-2 text-slate">On the intake call you talk us through how these really happen:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {page.audit.walk.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 max-w-[70ch] border-t border-line-strong/50 pt-6 text-[18px] font-medium">
          You get back what you pay for twice or do not use, which manual jobs cost you most, and the one to fix first.
        </p>
      </div>
    </section>
  );
}

export function HowItWorks({ page }: { page: LandingContent }) {
  const steps = [
    ["Now", CTA, "You tell us the manual job that hurts most, and what tools you use. We tell you if it sounds like something we can fix."],
    [`By ${o.deadline}`, "Take a slot", `Victor confirms your slot. It is held at the founder price when your ${o.audit} is paid and cleared by the deadline.`],
    [o.delivery, "Audit", page.january],
    [o.delivery, "First fix built", `You pick one named job from the audit. The ${o.balance} balance is due when the workflow starts. We build it for the tools you already use and deliver it in ${o.delivery}, in the order slots are booked.`],
    ["Once it runs", "Human approval", `${page.approval} Every action is logged, so you can see what was done and who approved it.`],
  ];
  return (
    <section className={`page section ${page.niche ? "" : "!pt-0"}`}>
      <h2 className="h2">How it works, from call to first fix</h2>
      <ol className="mt-8 md:mt-10">
        {steps.map(([when, name, text], i) => (
          <li key={name} data-reveal className="grid gap-1 border-t border-line-strong/50 py-5 md:grid-cols-[220px_1fr] md:gap-8">
            <span className="text-[16px] font-semibold text-blue">{when}</span>
            <div>
              <h3 className="h3">{i + 1}. {name}</h3>
              <p className="mt-1 max-w-[66ch] text-slate">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Photo slot={page.work} sizes="(min-width: 1160px) 1096px, 100vw" className="mt-8 hidden md:mt-12 md:block" />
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
            <li key={item} data-reveal className="flex gap-4 text-[18px] leading-snug">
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
      <h2 className="h2">Questions about the {o.audit} audit</h2>
      <div className="border-t border-line-strong/50">
        {faqsFor(page).map((f) => (
          <details key={f.question} className="group border-b border-line-strong/50">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-6 py-3 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
              <h3>{f.question}</h3>
              <Chevron />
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
    <section id="book" className="relative isolate overflow-hidden bg-panel">
      <Backdrop slot={images.book} tone="light" />
      <div className="page section grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <div>
          <h2 className="h2">{CTA}</h2>
          <ul className="mt-6 space-y-2 text-[18px]">
            <li>We talk about the manual job you name in the form.</li>
            <li>15 minutes, no pitch deck, no obligation.</li>
            <li>Your slot is held only once Victor confirms it.</li>
          </ul>
        </div>
        <div className="rounded-md bg-white p-5 md:p-8">
          <BookingForm page={page.path} niche={page.niche} example={page.jobExample} />
        </div>
      </div>
    </section>
  );
}
