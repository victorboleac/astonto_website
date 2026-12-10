import React from "react";
import type { Region } from "@config/pricing";
import { workflow } from "@content/site";

const money = (region: Region, n: number) => `${region === "us" ? "$" : "£"}${n.toLocaleString("en-GB")}`;

/** A window frame for product mock-ups. */
export function Window({ url, badge, children, className = "" }: { url: string; badge?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white bg-white shadow-lift ${className}`}>
      <div className="flex items-center gap-3 border-b border-line/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
        </span>
        <span className="truncate font-mono text-[11px] text-slate">{url}</span>
        {badge ? <span className="ml-auto shrink-0 rounded-md bg-amber-tint px-2 py-0.5 font-mono text-[10px] text-amber">{badge}</span> : null}
      </div>
      {children}
    </div>
  );
}

const rows: { tool: string; status: "keep" | "remove" | "merge"; note: string; uk: number; us: number }[] = [
  { tool: "Practice management", status: "keep", note: "Core system", uk: 180, us: 220 },
  { tool: "E-signature, tool A", status: "keep", note: "Used daily", uk: 45, us: 55 },
  { tool: "E-signature, tool B", status: "remove", note: "Same job as tool A", uk: 60, us: 75 },
  { tool: "Client portal", status: "merge", note: "Built into practice management", uk: 75, us: 90 },
  { tool: "AI assistant seats", status: "remove", note: "7 of 12 seats unused", uk: 140, us: 170 },
  { tool: "Receipt capture", status: "keep", note: "Feeds bookkeeping", uk: 90, us: 110 },
];

const statusStyle = {
  keep: "bg-go-soft text-go",
  remove: "bg-cut-soft text-cut",
  merge: "bg-blue-soft text-blue",
};

/** The monthly stack report, as a product mock-up. Labelled as an example: these are not client figures. */
export function StackReport({ region }: { region: Region }) {
  const cost = (r: (typeof rows)[number]) => (region === "us" ? r.us : r.uk);
  const total = rows.reduce((s, r) => s + cost(r), 0);
  const cut = rows.filter((r) => r.status !== "keep").reduce((s, r) => s + cost(r), 0);
  return (
    <Window url="app.astonto.com/stack-report" badge="Example figures">
      <div className="p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="mono">Monthly stack report</p>
            <p className="mt-1 text-[19px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>
              What you run, what it costs
            </p>
          </div>
          <div className="text-right">
            <p className="mono">To remove</p>
            <p className="text-[22px] font-semibold text-cut" style={{ letterSpacing: "-0.03em" }}>
              {money(region, cut)}
              <span className="text-[13px] font-normal text-slate"> / mo</span>
            </p>
          </div>
        </div>
        <ul className="mt-4 divide-y divide-line/70 rounded-xl border border-line/70">
          {rows.map((r) => (
            <li key={r.tool} className="flex items-center gap-3 px-3 py-2.5 text-[13px]">
              <span className={`w-[62px] shrink-0 rounded-md px-1.5 py-0.5 text-center font-mono text-[10px] uppercase ${statusStyle[r.status]}`}>
                {r.status}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate font-medium ${r.status === "remove" ? "text-slate line-through" : "text-ink"}`}>{r.tool}</span>
                <span className="block truncate text-[12px] text-slate">{r.note}</span>
              </span>
              <span className="font-mono text-[12px] text-ink">{money(region, cost(r))}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between font-mono text-[11px] text-slate">
          <span>{rows.length} tools checked</span>
          <span>
            Running total {money(region, total)} → {money(region, total - cut)}
          </span>
        </div>
      </div>
    </Window>
  );
}

const items: Record<string, { id: string; label: string; state: "done" | "wait" | "draft" }[]> = {
  onboarding: [
    { id: "#0412", label: "Engagement letter", state: "done" },
    { id: "#0413", label: "ID check", state: "wait" },
  ],
  bookkeeping: [
    { id: "#2291", label: "Receipts coded", state: "done" },
    { id: "#2292", label: "Unclear item", state: "wait" },
  ],
  invoice: [{ id: "#7710", label: "March fees", state: "wait" }],
  chase: [
    { id: "#7698", label: "Reminder 2", state: "draft" },
    { id: "#0409", label: "Bank statements", state: "done" },
  ],
  report: [{ id: "#3305", label: "Monthly pack", state: "draft" }],
};

const stateStyle = {
  done: ["bg-go-dot", "Done"],
  wait: ["bg-amber", "Needs approval"],
  draft: ["bg-blue", "Drafted"],
} as const;

/** One accounting workflow, end to end, as a product mock-up. */
export function WorkflowBoard() {
  return (
    <Window url="app.astonto.com/workflow/accounting" badge="Example">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="mono">Implementation Studio</p>
            <p className="mt-1 text-[19px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>
              Onboarding to report
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-go-soft px-2.5 py-1 font-mono text-[11px] text-go">
            <span className="h-1.5 w-1.5 rounded-full bg-go-dot" /> live
          </span>
        </div>
        <ol className="mt-4 grid grid-cols-5 gap-2">
          {workflow.map((step, i) => (
            <li key={step.key} className="min-w-0 rounded-xl bg-panel p-2">
              <p className="truncate font-mono text-[10px] uppercase text-slate">
                {String(i + 1).padStart(2, "0")} {step.key}
              </p>
              <ul className="mt-2 space-y-1.5">
                {items[step.key].map((it) => (
                  <li key={it.id} className="rounded-lg bg-white p-1.5 shadow-sm">
                    <p className="truncate text-[11px] font-medium text-ink">{it.label}</p>
                    <p className="mt-0.5 flex items-center gap-1 font-mono text-[9px] text-slate">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${stateStyle[it.state][0]}`} />
                      <span className="truncate">{stateStyle[it.state][1]}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-amber/30 bg-amber-tint px-3 py-2.5">
          <p className="text-[12px] text-ink">
            <span className="font-semibold">3 items</span> wait for your team to approve
          </p>
          <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-white">Review</span>
        </div>
      </div>
    </Window>
  );
}

/** Software spend by month, before and after the audit. Example figures, labelled as such. */
export function SpendChart({ region }: { region: Region }) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const spend = [610, 640, 655, 670, 590, 420, 405, 395];
  const max = 700;
  return (
    <Window url="app.astonto.com/spend" badge="Example figures">
      <div className="p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="mono">Software spend per month</p>
            <p className="mt-1 text-[19px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>
              Before and after the audit
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-go-soft px-2.5 py-1 font-mono text-[11px] text-go">
            <span className="h-1.5 w-1.5 rounded-full bg-go-dot" /> report sent
          </span>
        </div>
        <div className="mt-6 flex h-48 items-end gap-3 border-b border-line/70 pb-px">
          {spend.map((v, i) => (
            <div key={months[i]} className="flex flex-1 flex-col items-center gap-2">
              <span className="font-mono text-[10px] text-slate">{money(region, v)}</span>
              <span
                className={`bar w-full rounded-t-lg ${i < 4 ? "bg-blue-tint" : i === 4 ? "bg-blue" : "bg-go-dot"}`}
                style={{ height: `${(v / max) * 150}px`, animationDelay: `${i * 60}ms` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-3">
          {months.map((m, i) => (
            <span key={m} className={`flex-1 text-center font-mono text-[10px] ${i === 4 ? "text-blue" : "text-slate"}`}>{i === 4 ? "Audit" : m}</span>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 text-[12px]">
          {[["What you run", "14 tools"], ["What it costs", `${money(region, 395)} / mo`], ["What to remove", "1 tool"]].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-panel p-3">
              <p className="font-mono text-[10px] text-slate">{k}</p>
              <p className="mt-1 font-semibold text-ink">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}
