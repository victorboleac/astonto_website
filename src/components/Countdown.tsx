"use client";

import React, { useEffect, useState } from "react";

/** Days, hours and minutes left until the deadline. Renders nothing on the server, so there is no stale time in the HTML. */
export function Countdown({ deadline, className = "" }: { deadline: string; className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return <span className={className}>&nbsp;</span>;
  const left = new Date(deadline).getTime() - now;
  if (left <= 0) return <span className={className}>The Founder Offer has closed.</span>;
  const d = Math.floor(left / 86_400_000);
  const h = Math.floor((left % 86_400_000) / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  return (
    <span className={className} role="timer" aria-live="off">
      {d} days, {h} hours, {m} minutes left
    </span>
  );
}
