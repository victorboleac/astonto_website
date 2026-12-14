"use client";

import React, { useEffect, useRef, useState } from "react";
import type { NicheKey } from "@content/pages";
import { createPaper } from "./engine";
import { sceneFor } from "./scenes";

/** The height kept free for the paper under the text on a phone. Matches the padding in Hero. */
const ROOM = 340;

/** The paper behind the hero. It repeats what the headline says, so screen readers skip it. */
export function HeroPaper({ niche }: { niche: NicheKey | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const hold = useRef(false);
  const wake = useRef(() => {});

  useEffect(() => {
    const el = canvas.current;
    const paper = el && createPaper(el);
    if (!el || !paper) return;
    const scene = sceneFor(niche);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let inView = false;
    let pointer = 0;
    let follow = 0;

    const moment = () => (still.matches ? scene.settled + 1 : clock.current);
    const paint = () => {
      const t = moment();
      const width = el.clientWidth;
      const wide = width >= 1024;
      /* On a wide screen the paper stands in the middle of the room left beside the text. */
      const edge = Math.max((width - 1160) / 2, 0) + 32 + 600;
      const room = width - edge;
      const closer = scene.closer?.(t) ?? 1;
      paper.draw(scene.pieces(t), {
        yaw: scene.yaw + (still.matches ? 0 : Math.sin(t * 0.16) * 0.1) + follow * 0.12,
        pitch: scene.pitch,
        target: scene.target,
        place: wide ? [(edge + Math.min(room / 2, 330)) / width, 0.55] : [0.5, 1 - ROOM / 2 / el.clientHeight],
        scale: (wide ? Math.min(room / 6.2, 100) * scene.scale : Math.min(width / 6.4, 61) * scene.phone) * closer,
      });
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      /* Once everything has landed the movement is slow, so half the frames are enough. */
      if (clock.current > scene.settled && now - last < 30) return;
      clock.current += Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      follow += (pointer - follow) * 0.04;
      paint();
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (still.matches || hold.current) paint();
      else if (inView) frame = requestAnimationFrame(tick);
    };
    wake.current = update;
    const size = new ResizeObserver(() => {
      paper.resize();
      paint();
    });
    /* On a phone the paper is further down the screen, so it waits until it can be seen. */
    const watch = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting && (clock.current > 0 || e.intersectionRatio >= 0.4);
        update();
      },
      { threshold: [0, 0.4] }
    );
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pointer = (e.clientX / window.innerWidth) * 2 - 1;
    };
    const lost = () => {
      cancelAnimationFrame(frame);
      setReady(false);
    };
    size.observe(el);
    watch.observe(stage.current ?? el);
    still.addEventListener("change", update);
    window.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("webglcontextlost", lost);
    setReady(true);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      watch.disconnect();
      still.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
      el.removeEventListener("webglcontextlost", lost);
    };
  }, [niche]);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className={`hero-paper absolute inset-0 h-full w-full transition-opacity duration-700 motion-reduce:transition-none ${ready ? "" : "opacity-0"}`} />
      <div ref={stage} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px] lg:h-full" />
      {ready && (
        <button
          type="button"
          onClick={() => {
            hold.current = !paused;
            setPaused(!paused);
            wake.current();
          }}
          aria-label={paused ? "Play the paper animation" : "Pause the paper animation"}
          className="absolute bottom-1 right-1 z-10 flex h-11 w-11 items-center justify-center text-slate hover:text-ink motion-reduce:hidden md:bottom-3 md:right-4"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2.5v11l9-5.5z" : "M4 3h2.6v10H4zM9.4 3H12v10H9.4z"} />
          </svg>
        </button>
      )}
    </>
  );
}
