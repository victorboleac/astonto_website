import React from "react";

/** The Astonto mark: a stack that gets smaller. */
export function LogoMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <rect x="1" y="2" width="18" height="4.5" rx="1.5" fill="#0E1116" />
      <rect x="1" y="8" width="13" height="4.5" rx="1.5" fill="#0E1116" />
      <rect x="1" y="14" width="8" height="4.5" rx="1.5" fill="#2E5BFF" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-[17px] font-semibold text-ink" style={{ letterSpacing: "-0.03em" }}>
      <LogoMark />
      Astonto
    </span>
  );
}
