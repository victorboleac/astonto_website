"use client";

import { useEffect } from "react";

/**
 * Moves sections in as they are reached. Only things still below the screen are ever hidden, and only once this has run,
 * so nothing flashes, search engines see everything, and the page reads normally without JavaScript or with reduced motion.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const show = (el: Element) => el.classList.remove("reveal-wait");
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          show(e.target);
          watch.unobserve(e.target);
        }
      },
      // Reaches far above the screen, so anything jumped past, by a link or the End key, is shown too.
      { rootMargin: "100000px 0px -8% 0px" }
    );
    for (const el of waiting) {
      el.classList.add("reveal", "reveal-wait");
      watch.observe(el);
    }
    const showAll = () => waiting.forEach(show);
    window.addEventListener("beforeprint", showAll);
    return () => {
      watch.disconnect();
      window.removeEventListener("beforeprint", showAll);
      showAll();
    };
  }, []);
  return null;
}
