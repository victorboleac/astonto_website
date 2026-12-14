"use client";

import React, { useEffect, useRef, useState } from "react";
import type { NicheKey } from "@content/pages";
import { drawingFor, HEIGHT, WIDTH, type Stroke } from "@/components/heroDrawings";

/** Seconds. The lines loosen, stay loose for a moment, sort themselves out, then rest for most of the loop. */
const LOOSEN = 1.5;
const SORT = 2.8;
const SORT_EACH = 1.7;
const SORT_SPREAD = 1.3;
const FINISH = 5.5;
const LOOP = 13;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);

/** How far a stroke is from its place, 0 to 1. `place` is its position in the queue, 0 to 1. */
function looseness(t: number, place: number) {
  if (t < SORT) return ease(clamp((t - place * 0.4) / (LOOSEN - 0.4)));
  return 1 - ease(clamp((t - SORT - place * SORT_SPREAD) / SORT_EACH));
}

function draw({ tidy, loose }: Stroke, away: number, t = 0, i = 0) {
  const p = tidy.map((n, k) => (n + (loose[k] - n) * away + away * 4 * Math.sin(t * 1.3 + i + (k % 2))).toFixed(1));
  let d = `M${p[0]} ${p[1]}`;
  for (let k = 2; k < p.length; k += 6) d += `C${p.slice(k, k + 6).join(" ")}`;
  return d;
}

/**
 * The thin line drawing beside the headline. It says nothing the headline does not, so screen readers skip it.
 * The server sends the finished drawing, which is also what stays with reduced motion or without JavaScript.
 */
export function HeroLines({ niche }: { niche: NicheKey | null }) {
  const drawing = drawingFor(niche);
  const svg = useRef<SVGSVGElement>(null);
  const clock = useRef(-1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = svg.current;
    if (!el || paused) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const strokes = Array.from(el.querySelectorAll<SVGPathElement>("[data-stroke]"));
    const marks = Array.from(el.querySelectorAll<SVGElement>("[data-mark]"));
    const finish = Array.from(el.querySelectorAll<SVGPathElement>("[data-finish]"));
    let frame = 0;
    let last = 0;
    let rested = false;

    const paint = (t: number) => {
      drawing.strokes.forEach((s, i) => {
        if (!s.faint) strokes[i].setAttribute("d", draw(s, looseness(t, i / drawing.strokes.length), t, i));
      });
      const done = (i: number, n: number, from: number) => (t < FINISH - 0.6 ? 1 - clamp(t / 0.5) : clamp((t - from - (i / n) * 0.8) / 0.6));
      marks.forEach((m, i) => m.style.setProperty("opacity", String(done(i, marks.length, FINISH - 0.6))));
      finish.forEach((f, i) => {
        const drawn = ease(done(i, finish.length, FINISH));
        f.style.setProperty("stroke-dashoffset", String(1 - drawn));
        f.style.setProperty("opacity", drawn ? "1" : "0");
      });
    };
    const tick = (now: number) => {
      /* A long gap means the drawing was off screen or in another tab. Carry on from where it was. */
      clock.current += Math.min(0.05, (now - last) / 1000);
      if (clock.current > LOOP) clock.current = 0;
      last = now;
      /* Nothing moves while the finished drawing rests, so nothing is redrawn. */
      const resting = clock.current > FINISH + 2;
      if (!resting || !rested) paint(clock.current);
      rested = resting;
      frame = requestAnimationFrame(tick);
    };
    let inView = false;
    const update = () => {
      cancelAnimationFrame(frame);
      if (still.matches) {
        clock.current = -1;
        paint(-1);
      } else if (inView) frame = requestAnimationFrame(tick);
    };
    const watch = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      update();
    });
    watch.observe(el);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      still.removeEventListener("change", update);
    };
  }, [drawing, paused]);

  return (
    <div className="relative">
      <svg ref={svg} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block h-auto w-full" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {drawing.marks.map((m) => (
          <rect key={`${m.x} ${m.y}`} data-mark x={m.x} y={m.y} width={m.w} height={m.h} rx={m.r} className="fill-sun" />
        ))}
        {drawing.strokes.map((s, i) => (
          <path key={i} data-stroke d={draw(s, 0)} className={s.faint ? "stroke-line" : "stroke-ink"} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
        {drawing.finish.map((d) => (
          <path key={d} data-finish d={d} pathLength="1" strokeDasharray="1" className="stroke-blue" strokeWidth="2.5" />
        ))}
      </svg>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play the line animation" : "Pause the line animation"}
        className="absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center text-line-strong hover:text-ink motion-reduce:hidden"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2.5v11l9-5.5z" : "M4 3h2.6v10H4zM9.4 3H12v10H9.4z"} />
        </svg>
      </button>
    </div>
  );
}
