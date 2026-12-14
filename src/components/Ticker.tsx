"use client";

import React, { useState } from "react";
import { offer as o } from "@config/offer";
import { siteConfig } from "@config/site";

/** Offer facts only. Never a count of slots left unless it is the real one. */
const news = [
  siteConfig.tagline,
  `Founder offer: ${o.audit} audit`,
  `${o.slots} slots, until ${o.deadline}`,
  `Credited in full against your first workflow`,
  `Audit and first workflow delivered in ${o.delivery}`,
];

/** The running announcement bar. It stops on hover, with its own button, and for anyone who has asked for less motion. */
export function Ticker({ className = "" }: { className?: string }) {
  const [paused, setPaused] = useState(false);
  const copy = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="ticker-copy">
      {news.map((n) => (
        <li key={n} className="flex items-center whitespace-nowrap">
          {n}
          <span aria-hidden="true" className="mx-5 h-1.5 w-1.5 rounded-full bg-ink" />
        </li>
      ))}
    </ul>
  );
  return (
    <div role="group" aria-label="Announcement" className={`ticker items-center bg-sun text-[15px] font-semibold text-ink ${className}`} data-paused={paused}>
      <div className="ticker-window min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track">
          {copy(false)}
          {copy(true)}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play the announcement" : "Pause the announcement"} className="ticker-button flex h-11 w-11 shrink-0 items-center justify-center">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
        </svg>
      </button>
    </div>
  );
}
