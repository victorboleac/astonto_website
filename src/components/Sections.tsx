import React from "react";
import type { Region } from "@config/pricing";
import { pricing, priceLabel } from "@config/pricing";
import { toolKinds, workflow } from "@content/site";
import { RLink as Link } from "@/components/RLink";
import { Ticks, ArrowRight } from "@/components/Icons";
import { WithTodos } from "@/components/Todo";

/** A tiny abstract picture for each workflow card, drawn with blocks. */
function MiniScene({ kind }: { kind: string }) {
  const bar = (w: string, c = "bg-line-strong") => <span className={`block h-2 rounded-full ${c}`} style={{ width: w }} />;
  const box = (children: React.ReactNode, extra = "") => <div className={`rounded-xl bg-white p-3 shadow-sm ${extra}`}>{children}</div>;
  switch (kind) {
    case "onboarding":
      return (
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((c) => (
            <div key={c} className="space-y-2">
              {bar("60%", "bg-ink/70")}
              {[0, 1].map((r) => <React.Fragment key={r}>{box(<div className="space-y-1.5">{bar("80%")}{bar("50%")}</div>, c === 1 && r === 0 ? "!bg-blue [&_span]:!bg-white/70" : "")}</React.Fragment>)}
            </div>
          ))}
        </div>
      );
    case "bookkeeping":
      return (
        <div className="flex h-full items-end gap-2">
          {[40, 55, 35, 70, 60, 85, 75].map((h, i) => (
            <span key={i} className={`flex-1 rounded-md ${i === 5 ? "bg-blue" : i === 6 ? "bg-go-dot" : "bg-blue-tint"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      );
    case "invoice":
      return box(
        <div className="space-y-2">
          {bar("40%", "bg-ink/70")}
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex justify-between">{bar("45%")}{bar("18%")}</div>
          ))}
          <div className="flex justify-end pt-1"><span className="h-5 w-16 rounded-full bg-blue" /></div>
        </div>
      );
    case "chase":
      return (
        <div className="space-y-2">
          {[0, 1, 2].map((r) => (
            <React.Fragment key={r}>{box(
              <div className="flex items-center justify-between">
                <div className="w-2/3 space-y-1.5">{bar("70%")}{bar("40%")}</div>
                <span className={`h-2.5 w-2.5 rounded-full ${r === 0 ? "bg-go-dot" : r === 1 ? "bg-amber" : "bg-line-strong"}`} />
              </div>
            )}</React.Fragment>
          ))}
        </div>
      );
    case "report":
      return box(
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#E7ECFF" strokeWidth="6" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#2E5BFF" strokeWidth="6" strokeDasharray="60 88" />
          </svg>
          <div className="flex-1 space-y-1.5">{bar("80%", "bg-ink/70")}{bar("60%")}{bar("70%")}</div>
        </div>
      );
    default:
      return (
        <div className="grid h-full grid-cols-4 gap-2">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`rounded-lg border-2 border-dashed ${i === 5 ? "border-blue bg-blue-soft" : "border-line-strong"}`} />
          ))}
        </div>
      );
  }
}

/** Workflow gallery, one card per step of the accounting workflow, plus "your workflow". */
export function WorkflowGallery() {
  const cards = [...workflow, { key: "yours", title: "Your workflow", does: "Something else eats your team's week? We map it in the first weeks and build that instead." }];
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <li key={c.key} className="group flex flex-col overflow-hidden rounded-card border border-white/80 bg-white/70 shadow-float transition duration-150 hover:-translate-y-0.5 hover:shadow-lift">
          <div className="h-44 bg-panel p-5">
            <MiniScene kind={c.key} />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[18px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>{c.title}</h3>
              <span className="chip shrink-0 uppercase">{c.key === "yours" ? "Custom" : `Step ${String(i + 1).padStart(2, "0")}`}</span>
            </div>
            <p className="mt-2 flex-1 text-[15px] text-slate">{c.does}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4">
              <span className="mono">90 days</span>
              <Link href="/implementation-studio" className="inline-flex items-center gap-1 text-[14px] font-semibold text-blue">
                Build this <ArrowRight />
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The kinds of software the audit covers, as a grid of tiles. Some are flagged, as in a real audit. */
export function ToolGrid() {
  const flagged = new Set(["Es", "Ai", "Cp"]);
  return (
    <div className="rounded-card border border-white/80 bg-white/70 p-5 shadow-float">
      <div className="flex items-center justify-between font-mono text-[11px] text-slate">
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-go-dot" /> audit: in progress</span>
        <span>example</span>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {toolKinds.map(([code, name]) => {
          const f = flagged.has(code);
          return (
            <li key={code} className="relative rounded-xl border border-line/70 bg-white p-3">
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[12px] ${f ? "bg-cut-soft text-cut" : "bg-panel text-ink"}`}>{code}</span>
              <p className="mt-3 text-[13px] font-semibold leading-tight text-ink">{name}</p>
              <p className={`mt-0.5 font-mono text-[10px] ${f ? "text-cut" : "text-slate"}`}>{f ? "overlap" : "checked"}</p>
              {f ? <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-cut" aria-hidden="true" /> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Three price cards. The middle one is the build, on blue. */
export function PricingCards({ region }: { region: Region }) {
  const p = pricing[region];
  const run = p.find((l) => l.id === "studio-run")!;
  const cards = [
    {
      name: "AI Spend Audit",
      for: "Find out what your stack really costs.",
      price: priceLabel(region, "spend-audit"),
      per: "one-off",
      cta: "Book a spend audit",
      points: ["Every tool, seat and AI subscription listed", "Overlaps and unused seats marked", "A plan for the cheaper stack"],
      featured: false,
    },
    {
      name: "AI Implementation Studio",
      for: "One workflow, built in 90 days.",
      price: priceLabel(region, "studio-build"),
      per: "per workflow",
      cta: "Start a workflow",
      points: ["Workflow chosen with you", "AI reads and drafts, your team approves", "Every step logged", `Running it after launch: ${run.label} a month`],
      featured: true,
    },
    {
      name: "Monthly stack report",
      for: "Keep the stack small.",
      price: priceLabel(region, "stack-report"),
      per: pricing[region].find((l) => l.id === "stack-report")?.label ? "per month" : "quoted after the audit",
      cta: "Ask about the report",
      points: ["What you run", "What it costs", "What to remove"],
      featured: false,
    },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
      {cards.map((c) => (
        <div
          key={c.name}
          className={`relative flex flex-col rounded-card p-7 ${c.featured ? "bg-blue text-white shadow-blue lg:-my-4 lg:py-11" : "border border-white/80 bg-white/80 shadow-float"}`}
        >
          {c.featured ? (
            <span className="absolute right-5 top-5 rounded-md bg-go-dot px-2 py-0.5 font-mono text-[10px] uppercase text-ink">90 days</span>
          ) : null}
          <h3 className="text-[20px] font-semibold" style={{ letterSpacing: "-0.03em" }}>{c.name}</h3>
          <p className={`mt-1 text-[15px] ${c.featured ? "text-white/80" : "text-slate"}`}>{c.for}</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[40px] font-semibold leading-none" style={{ letterSpacing: "-0.05em" }}>
              <WithTodos text={c.price} />
            </span>
            <span className={`text-[13px] ${c.featured ? "text-white/70" : "text-slate"}`}>{c.per}</span>
          </p>
          <Link
            href="/contact"
            className={`btn mt-6 justify-between !px-5 ${c.featured ? "bg-white text-ink hover:bg-mist" : "border border-line bg-white text-ink hover:border-line-strong"}`}
          >
            {c.cta}
            <span className={`btn-icon ${c.featured ? "!bg-blue text-white" : "!bg-panel"}`}>
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
          <div className={`my-6 h-px ${c.featured ? "bg-white/20" : "bg-line/70"}`} />
          <ul className={`space-y-2.5 text-[14px] ${c.featured ? "[&_.tick]:bg-white/20 [&_.tick]:text-white" : ""}`}>
            {c.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span className="tick" aria-hidden="true">
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2.5 6.2l2.3 2.3L9.5 3.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export { Ticks };
