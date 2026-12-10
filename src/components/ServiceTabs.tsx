"use client";

import React, { useEffect, useState } from "react";
import type { Region } from "@config/pricing";
import { services } from "@content/site";
import { SpendChart, WorkflowBoard } from "@/components/Mocks";
import { Ticks } from "@/components/Icons";
import { TextLink } from "@/components/Blocks";

const list = [services.shrinker, services.studio];

/** The two services as stacked cards on the left; the product view for the active one on the right. */
export function ServiceTabs({ region }: { region: Region }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % list.length), 9000);
    return () => window.clearTimeout(t);
  }, [active, auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="space-y-4 lg:col-span-5" role="tablist" aria-label="Astonto services">
        {list.map((s, i) => {
          const on = i === active;
          return (
            <div key={s.n} className={`rounded-card border transition duration-150 ${on ? "border-white bg-white shadow-lift" : "border-transparent bg-white/40 hover:bg-white/70"}`}>
              <button
                type="button"
                role="tab"
                id={`svc-tab-${i}`}
                aria-selected={on}
                aria-controls={`svc-panel-${i}`}
                onClick={() => pick(i)}
                className="flex w-full items-baseline gap-4 px-6 pt-6 text-left"
              >
                <span className="font-mono text-[12px] text-blue">{s.n}</span>
                <span className="text-[22px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>
                  {s.name}
                </span>
              </button>
              <div className={on ? "px-6 pb-6 pl-[3.4rem]" : "px-6 pb-6 pl-[3.4rem]"}>
                <p className="mt-2 text-[15px] font-semibold text-ink">{s.short}</p>
                {on ? (
                  <>
                    <p className="mt-2 text-[15px] text-slate">{s.body}</p>
                    <Ticks items={s.points} className="mt-5" />
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {s.chips.map((c) => (
                        <span key={c} className="chip">
                          <span className="h-1.5 w-1.5 rounded-[2px] bg-blue" aria-hidden="true" />
                          {c}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6">
                      <TextLink href={s.href}>More about {s.name.split(" +")[0]}</TextLink>
                    </div>
                    {auto ? (
                      <div className="mt-6 h-[3px] overflow-hidden rounded-full bg-panel" aria-hidden="true">
                        <div key={active} className="h-full origin-left bg-blue" style={{ animation: "svc-progress 9s linear both" }} />
                      </div>
                    ) : null}
                  </>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative lg:col-span-7">
        <div className="absolute -inset-4 rounded-[28px] bg-white/40 grid-bg" aria-hidden="true" />
        {list.map((s, i) => (
          <div key={s.n} role="tabpanel" id={`svc-panel-${i}`} aria-labelledby={`svc-tab-${i}`} hidden={i !== active} className="relative">
            {i === 0 ? <SpendChart region={region} /> : <WorkflowBoard />}
          </div>
        ))}
      </div>
      <style>{`@keyframes svc-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </div>
  );
}
