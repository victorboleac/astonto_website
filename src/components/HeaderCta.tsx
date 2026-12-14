"use client";

import { usePathname } from "next/navigation";
import { landingPages } from "@content/pages";

/** Goes to the form on this page, or to the homepage form from pages without one. */
export function HeaderCta({ label }: { label: string }) {
  const pathname = usePathname();
  const here = landingPages.some((p) => p.path === pathname);
  return (
    <a href={here ? "#book" : "/#book"} className="btn !min-h-[44px] !px-4 !text-[15px]">
      {label}
    </a>
  );
}
