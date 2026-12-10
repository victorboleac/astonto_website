import React from "react";
import NextLink from "next/link";
import { regionPath, regions, US_ENABLED, type Region } from "@lib/region";
import { pricing } from "@config/pricing";
import { getBreadcrumbSchema, getServiceSchema } from "@lib/schema";
import { PageHero, CtaPanel } from "@/components/Blocks";
import { PricingCards } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { WithTodos } from "@/components/Todo";

export const pricingInfo = (region: Region) => ({
  title: "Astonto Pricing — Spend Audit and Implementation Studio",
  description: `${regions[region].label} prices for the AI Spend Audit, the monthly stack report and AI Implementation Studio. Pay for the work, not per seat.`,
  path: "/pricing",
});

export function PricingView({ region }: { region: Region }) {
  const meta = pricingInfo(region);
  const other: Region = region === "uk" ? "us" : "uk";
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([{ name: "Home", item: regionPath(region, "/") }, { name: "Pricing", item: regionPath(region, meta.path) }]),
          getServiceSchema({ name: "Astonto services", description: meta.description, path: regionPath(region, meta.path), lines: pricing[region], region }),
        ]}
      />
      <PageHero pill={`${regions[region].label} prices`} title="Pay for the work," accent="not per seat." lead="Start with the audit, or go straight to a workflow. Prices are fixed before we start." />

      <section className="page pb-20">
        <PricingCards region={region} />

        <div className="mt-16 overflow-x-auto rounded-card border border-white/80 bg-white/80 shadow-float" tabIndex={0} role="region" aria-label="Every price">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <caption className="sr-only">{regions[region].label} prices</caption>
            <thead>
              <tr className="font-mono text-[11px] uppercase text-slate" style={{ letterSpacing: "0.08em" }}>
                <th scope="col" className="px-6 py-4 font-medium">Service</th>
                <th scope="col" className="px-6 py-4 font-medium">What you buy</th>
                <th scope="col" className="px-6 py-4 font-medium">Price</th>
              </tr>
            </thead>
            <tbody>
              {pricing[region].map((l) => (
                <tr key={l.id} className="border-t border-line/70">
                  <td className="px-6 py-4 text-slate">{l.service === "stack-shrinker" ? "Stack Shrinker" : "Implementation Studio"}</td>
                  <th scope="row" className="px-6 py-4 font-semibold text-ink">{l.item}</th>
                  <td className="whitespace-nowrap px-6 py-4 text-ink">
                    <WithTodos text={l.label ?? "On request"} /> <span className="text-[13px] text-slate">{l.label ? l.unit : "after the audit"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {US_ENABLED ? (<p className="mt-6 text-[15px] text-slate">
          Based in the {regions[other].country}?{" "}
          <NextLink href={regionPath(other, "/pricing")} hrefLang={regions[other].hreflang} className="link">
            See {regions[other].label} prices
          </NextLink>
          .
        </p>) : null}
      </section>

      <CtaPanel title="Not sure where to start?" accent="Start with the audit." body="It shows what your stack costs and which workflow is worth building first." note="We reply within 24 hours." />
    </>
  );
}
