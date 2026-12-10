"use client";

import React, { useState } from "react";
import { WithTodos } from "@/components/Todo";

/** Accordion in white cards. Every answer stays in the page source, open or closed. */
export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className="rounded-2xl border border-white/80 bg-white/80 shadow-float">
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[17px] font-semibold text-ink"
                style={{ letterSpacing: "-0.02em" }}
              >
                {item.question}
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition duration-150 ${isOpen ? "bg-blue text-white" : "bg-panel text-ink"}`}>
                  <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M2 6h8" strokeLinecap="round" />
                    {isOpen ? null : <path d="M6 2v8" strokeLinecap="round" />}
                  </svg>
                </span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="px-6 pb-6 text-[16px] text-slate">
              <p className="max-w-2xl">
                <WithTodos text={item.answer} />
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
