import Link from "next/link";
import { CTA } from "@config/offer";
import { Logo } from "@/components/Logo";
import { HeaderCta } from "@/components/HeaderCta";
import { Ticker } from "@/components/Ticker";

/** The logo, the announcement and the one thing to do next. On phones and tablets the announcement is its own strip on top, which scrolls away. */
export function Header() {
  return (
    <header className="sticky top-[-44px] z-40 lg:top-0 border-b border-line bg-paper">
      <Ticker className="flex h-11 lg:hidden" />
      <div className="page flex h-[68px] items-center justify-between gap-4 lg:gap-10">
        <Link href="/" aria-label="Astonto home" className="inline-flex min-h-[44px] items-center">
          <Logo />
        </Link>
        <Ticker className="hidden min-w-0 flex-1 overflow-hidden rounded-full lg:flex" />
        <HeaderCta label={CTA} />
      </div>
    </header>
  );
}
