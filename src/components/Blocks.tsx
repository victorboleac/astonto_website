import React from "react";
import { RLink as Link } from "@/components/RLink";
import { BtnArrow, ArrowRight } from "@/components/Icons";

/** Section heading: blue kicker, big headline with an optional serif accent, short lead. */
export function SectionHead({
  kicker,
  title,
  accent,
  after,
  lead,
  center = false,
}: {
  kicker: string;
  title: string;
  accent?: string;
  after?: string;
  lead?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="kicker">{kicker}</p>
      <h2 className="h2 mt-5">
        {title} {accent ? <span className="accent">{accent}</span> : null}
        {after ? ` ${after}` : null}
      </h2>
      {lead ? <p className={`lead mt-5 ${center ? "mx-auto" : ""} max-w-2xl`}>{lead}</p> : null}
    </div>
  );
}

/** The small announcement pill above a hero headline. */
export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 font-mono text-[12px] text-slate shadow-sm backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-blue" aria-hidden="true" />
      {children}
    </p>
  );
}

export function PrimaryCta({ children = "Book a spend audit", href = "/contact" }: { children?: React.ReactNode; href?: string }) {
  return (
    <Link href={href} className="btn-blue">
      {children}
      <BtnArrow />
    </Link>
  );
}

export function SecondaryCta({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link href={href} className="btn-white">
      {children}
    </Link>
  );
}

export function TextLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue hover:underline">
      {children}
      <ArrowRight />
    </Link>
  );
}

/** Subpage hero. */
export function PageHero({
  pill,
  title,
  accent,
  lead,
  children,
  visual,
}: {
  pill: string;
  title: string;
  accent?: string;
  lead: React.ReactNode;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className={`page relative grid gap-12 pb-16 pt-12 md:pt-20 ${visual ? "lg:grid-cols-2 lg:items-center" : ""}`}>
        <div className="rise">
          <Pill>{pill}</Pill>
          <h1 className="h1 mt-6 max-w-3xl">
            {title} {accent ? <span className="accent">{accent}</span> : null}
          </h1>
          <p className="lead mt-6 max-w-xl">{lead}</p>
          {children ? <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div> : null}
        </div>
        {visual ? <div className="rise" style={{ animationDelay: "120ms" }}>{visual}</div> : null}
      </div>
    </section>
  );
}

/** Closing panel on every page. */
export function CtaPanel({ title, accent, body, cta = "Book a spend audit", note }: { title: string; accent: string; body: string; cta?: string; note?: string }) {
  const tiles = Array.from({ length: 40 }, (_, i) => i);
  return (
    <section className="page pt-8">
      <div className="relative overflow-hidden rounded-[28px] bg-blue px-6 py-14 text-white shadow-blue md:px-14 md:py-20">
        <div className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 grid-cols-8 gap-2.5 md:grid" aria-hidden="true">
          {tiles.map((i) => (
            <span
              key={i}
              className={`h-11 w-11 rounded-lg ${i % 11 === 3 ? "bg-go-dot/90" : i % 7 === 2 ? "bg-white/30" : "bg-white/10"} ${i % 5 === 1 ? "tile-out" : ""}`}
              style={{ animationDelay: `${(i * 0.37) % 6}s` }}
            />
          ))}
        </div>
        <div className="relative max-w-xl">
          <h2 className="text-[38px] font-semibold leading-[1] md:text-[56px]" style={{ letterSpacing: "-0.05em" }}>
            {title} <span className="font-serif font-normal italic">{accent}</span>
          </h2>
          <p className="mt-5 text-lg text-white/80">{body}</p>
          <div className="mt-8">
            <Link href="/contact" className="btn bg-white text-ink shadow-lift hover:bg-mist">
              {cta}
              <span className="btn-icon !bg-ink text-white">
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </div>
          {note ? <p className="mt-6 font-mono text-[13px] text-white/70">{note}</p> : null}
        </div>
      </div>
    </section>
  );
}
