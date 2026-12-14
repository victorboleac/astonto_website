"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Actor, Fix, Scene } from "@content/pages";

const actorStyle: Record<Actor, string> = {
  System: "border-line-strong bg-white text-ink",
  AI: "border-blue bg-white text-blue",
  You: "border-blue bg-blue text-white",
};

export function ActorTag({ who }: { who: Actor }) {
  return <span className={`inline-block w-[72px] rounded border px-1 py-0.5 text-center text-[14px] font-semibold ${actorStyle[who]}`}>{who}</span>;
}

function Mark({ state }: { state: "done" | "missing" | "stop" }) {
  const look = { done: "bg-blue text-white", missing: "border-2 border-dashed border-line-strong", stop: "bg-sun text-ink" }[state];
  return (
    <span className={`scene-mark flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${look}`}>
      {state === "missing" ? null : (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={state === "done" ? "M3 8.5l3.5 3.5L13 4.5" : "M8 3v6M8 12.6v.1"} />
        </svg>
      )}
    </span>
  );
}

/** A plain paper drawing of one step, with made-up names. The step's own text says the same thing, so this is hidden from screen readers. */
function Paper({ scene }: { scene: Scene }) {
  return (
    <div aria-hidden="true" className="scene rounded-md border border-line bg-white p-5 shadow-[0_10px_30px_-18px_rgba(14,17,22,0.45)] lg:p-7">
      <p className="text-[15px] font-semibold text-slate lg:text-[17px]">{scene.title}</p>
      {scene.message ? <p className="scene-line mt-3 rounded-md rounded-tl-none bg-blue/10 p-4 text-[16px] leading-snug text-ink lg:text-[18px]">{scene.message}</p> : null}
      {scene.rows ? (
        <ul className="mt-3 space-y-2.5">
          {scene.rows.map(([text, state], i) => (
            <li key={text} className="scene-line flex items-center gap-3 text-[17px] text-ink lg:text-[19px]" style={{ animationDelay: `${120 + i * 130}ms` }}>
              {state ? <Mark state={state} /> : null}
              <span>{text}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {scene.stamp ? (
        <p className="scene-stamp mt-4 inline-block -rotate-3 rounded border-2 border-blue px-3 py-1 text-[16px] font-semibold text-blue">{scene.stamp}</p>
      ) : null}
    </div>
  );
}

/**
 * One job, told as you scroll. On a wide screen the drawing stays in view and changes with the step being read.
 * On a phone each step carries its own drawing. Without JavaScript the steps are all still there to read.
 */
export function Story({ fix }: { fix: Fix }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const steps = Array.from(list.current.children);
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(steps.indexOf(e.target));
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    steps.forEach((s) => watch.observe(s));
    return () => watch.disconnect();
  }, []);

  const scenes = fix.scenes || [];
  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-16">
      <ol ref={list}>
        {fix.steps.map(([who, text], i) => (
          <li key={text} className="relative border-l-2 border-line pb-9 pl-7 last:pb-2 lg:flex lg:min-h-[220px] lg:flex-col lg:justify-center lg:py-6 lg:pl-10">
            <span aria-hidden="true" className={`absolute -left-[2px] top-0 w-[2px] bg-blue transition-[height] duration-500 ${i <= active ? "h-full" : "h-0"}`} />
            <ActorTag who={who} />
            <p className="mt-2 text-[18px] leading-snug lg:text-[21px]">{text}</p>
            {scenes[i] ? (
              <div className="mt-4 lg:hidden" data-reveal>
                <Paper scene={scenes[i]} />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[110px] flex h-[min(560px,calc(100vh-150px))] items-center rounded-md bg-sun/30 p-8 xl:p-12">
          <div className="w-full">{scenes[active] ? <Paper key={active} scene={scenes[active]} /> : null}</div>
        </div>
      </div>
    </div>
  );
}
