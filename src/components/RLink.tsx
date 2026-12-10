"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { priceLabel } from "@config/pricing";
import { regionFromPath, regionPath } from "@lib/region";

export const useRegion = () => regionFromPath(usePathname());

/** A link that stays inside the visitor's version of the site: /pricing on the UK site, /us/pricing on the US one. */
export function RLink({ href, ...rest }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const region = useRegion();
  return <Link href={regionPath(region, href)} {...rest} />;
}

/** The audit price for the visitor's region, for buttons. */
export function AuditPrice() {
  return <>{priceLabel(useRegion(), "spend-audit")}</>;
}
