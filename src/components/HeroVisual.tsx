import React from "react";
import type { Region } from "@config/pricing";
import { StackReport } from "@/components/Mocks";

/**
 * Hero: a field of tiles, one per tool a firm pays for. Some fade out, because the audit removes them.
 * The stack report floats on top, with two notes pinned to it.
 */
export function HeroVisual({ region }: { region: Region }) {
  const tiles = Array.from({ length: 64 }, (_, i) => i);
  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div className="absolute -right-10 -left-4 -inset-y-12 grid grid-cols-8 gap-3 opacity-90 [perspective:1400px]" aria-hidden="true">
        {tiles.map((i) => {
          const blue = i === 27 || i === 44;
          const green = i === 13 || i === 58;
          const out = !blue && !green && (i * 7) % 9 === 2;
          return (
            <span
              key={i}
              className={`aspect-square rounded-xl border ${
                blue ? "border-blue bg-blue shadow-blue" : green ? "border-go-dot/40 bg-go-dot/30" : "border-white/90 bg-white/55 shadow-sm"
              } ${out ? "tile-out" : blue ? "tile-pulse" : ""}`}
              style={{ animationDelay: `${(i * 0.53) % 7}s` }}
            />
          );
        })}
      </div>
      <div className="pointer-events-none absolute -inset-x-16 -inset-y-16 bg-[radial-gradient(closest-side,rgba(236,238,241,0)_55%,#ECEEF1)]" aria-hidden="true" />

      <div className="relative pt-6">
        <StackReport region={region} />
      </div>

      <div className="float-y absolute -left-4 -top-6 hidden items-center gap-2.5 rounded-xl border border-white bg-white px-3 py-2 shadow-lift sm:flex md:-left-10">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cut-soft font-mono text-[11px] text-cut">Es</span>
        <span>
          <span className="block text-[13px] font-semibold text-ink">Overlap found</span>
          <span className="block font-mono text-[10px] text-slate">two e-signature tools</span>
        </span>
      </div>
      <div className="float-y absolute -bottom-12 right-2 hidden items-center gap-2.5 rounded-xl border border-white bg-white px-3 py-2 shadow-lift sm:flex md:-right-8" style={{ animationDelay: "1.5s" }}>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue font-mono text-[11px] text-white">90</span>
        <span>
          <span className="block text-[13px] font-semibold text-ink">Then build one workflow</span>
          <span className="block font-mono text-[10px] text-slate">onboarding, in 90 days</span>
        </span>
      </div>
    </div>
  );
}
