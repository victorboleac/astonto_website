import Link from "next/link";
import { CTA } from "@config/offer";
import { Logo } from "@/components/Logo";
import { HeaderCta } from "@/components/HeaderCta";

/** The logo and the one thing to do next. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 on-dark border-b border-white/10 bg-night">
      <div className="page flex h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label="Astonto home" className="inline-flex min-h-[44px] items-center">
          <Logo onDark />
        </Link>
        <HeaderCta label={CTA} />
      </div>
    </header>
  );
}
