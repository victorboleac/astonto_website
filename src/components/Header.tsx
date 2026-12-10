"use client";

import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { headerNav, primaryCTA } from "@config/navigation";
import { RLink as Link, useRegion } from "@/components/RLink";
import { regionPath, regions, US_ENABLED, type Region } from "@lib/region";
import { Logo } from "@/components/Logo";

/** A floating bar: logo, pill nav, UK/US switch, one call to action. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const region = useRegion();
  const here = region === "us" ? pathname.replace(/^\/us/, "") || "/" : pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switcher = (
    <div className="flex rounded-full bg-panel p-0.5 font-mono text-[11px]" role="group" aria-label="Choose the UK or US site">
      {(Object.keys(regions) as Region[]).map((r) => (
        <NextLink
          key={r}
          href={regionPath(r, here)}
          hrefLang={regions[r].hreflang}
          aria-current={r === region ? "true" : undefined}
          className="rounded-full px-2.5 py-1 text-slate transition hover:text-ink aria-[current=true]:bg-white aria-[current=true]:text-ink aria-[current=true]:shadow-sm"
        >
          {regions[r].label}
        </NextLink>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div
        className={`mx-auto flex h-[60px] max-w-page items-center justify-between gap-4 rounded-2xl px-4 transition duration-150 ${
          scrolled || open ? "border border-white/80 bg-white/85 shadow-float backdrop-blur-md" : "border border-transparent"
        }`}
      >
        <Link href="/" aria-label="Astonto home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/80 bg-white/60 p-1 backdrop-blur">
            {headerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === regionPath(region, item.href) ? "page" : undefined}
                  className="block rounded-full px-3.5 py-1.5 text-[14px] text-slate transition hover:text-ink aria-[current=page]:bg-white aria-[current=page]:text-ink aria-[current=page]:shadow-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          {US_ENABLED ? switcher : null}
          <Link href={primaryCTA.href} className="btn-ink hidden !min-h-[38px] !px-4 !text-[14px] sm:inline-flex">
            {primaryCTA.label}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              {open ? <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" /> : <path d="M4 7h12M4 13h12" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="mx-auto mt-2 max-w-page rounded-2xl border border-white/80 bg-white p-3 shadow-float lg:hidden">
          <ul>
            {headerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg font-medium text-ink hover:bg-panel">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={primaryCTA.href} onClick={() => setOpen(false)} className="btn-ink mt-2 w-full">
            {primaryCTA.label}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
