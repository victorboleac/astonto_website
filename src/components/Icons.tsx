import React from "react";

export function ArrowRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M2.5 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Tick() {
  return (
    <span className="tick" aria-hidden="true">
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2.5 6.2l2.3 2.3L9.5 3.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Ticks({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 text-[15px] text-ink ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Tick />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A button's round arrow, as in "Book a spend audit (→)". */
export function BtnArrow() {
  return (
    <span className="btn-icon">
      <ArrowRight className="h-3 w-3" />
    </span>
  );
}
