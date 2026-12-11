import React from "react";
import { regionPath, type Region } from "@lib/region";
import { getBreadcrumbSchema, getContactPageSchema } from "@lib/schema";
import { siteConfig } from "@config/site";
import { PageHero } from "@/components/Blocks";
import { FOUNDER_OFFER, founderOffer } from "@config/offer";
import { AuditForm } from "@/components/AuditForm";
import { JsonLd } from "@/components/JsonLd";

export const contactInfo = (_region: Region) => ({
  title: FOUNDER_OFFER ? "Book a Free Call — Astonto Founder Offer" : "Book a Spend Audit — Astonto",
  description: FOUNDER_OFFER ? "Book a free 20-minute call about the Founder Offer: an audit of every tool and subscription you pay for, plus a first workflow, £1,000 in total. We reply within 24 hours." : "Book an AI Spend Audit or start a workflow with Astonto. Tell us about your firm and we reply within 24 hours.",
  path: "/contact",
});

export function ContactView({ region }: { region: Region }) {
  const meta = contactInfo(region);
  const details = [
    ["Phone", <a key="p" href={`tel:${siteConfig.contact.telephoneClean}`} className="hover:underline">{siteConfig.contact.telephone}</a>],
    ["Email", <a key="e" href={`mailto:${siteConfig.contact.email}`} className="hover:underline">{siteConfig.contact.email}</a>],
    ["Address", `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.postcode}, ${siteConfig.address.country}`],
    ["Company", `${siteConfig.legalName} · Company No. ${siteConfig.companyNumber}`],
  ] as const;
  return (
    <>
      <JsonLd data={[getBreadcrumbSchema([{ name: "Home", item: regionPath(region, "/") }, { name: "Contact", item: regionPath(region, meta.path) }]), getContactPageSchema()]} />
      {FOUNDER_OFFER ? (
        <PageHero pill={`Founder Offer · ends ${founderOffer.deadlineLabel}`} title="Book a free" accent="20-minute call." lead="Tell us about your firm. We reply within 24 hours with times for the call. You only pay if the offer fits your firm." />
      ) : (
        <PageHero pill="Contact" title="Book a" accent="spend audit." lead="Tell us about your firm and what you want to fix. We reply within 24 hours." />
      )}
      <section className="page grid gap-8 pb-10 lg:grid-cols-12">
        <div className="rounded-card border border-white/80 bg-white/80 p-6 shadow-float md:p-10 lg:col-span-8">
          {siteConfig.bookingUrl ? (
            <a href={siteConfig.bookingUrl} className="btn-blue">Choose a time</a>
          ) : (
            <AuditForm source={region} submitLabel={FOUNDER_OFFER ? "Request my call" : "Send"} />
          )}
        </div>
        <aside className="lg:col-span-4">
          <dl className="divide-y divide-line/70 rounded-card border border-white/80 bg-white/80 shadow-float">
            {details.map(([k, v]) => (
              <div key={k} className="px-6 py-5">
                <dt className="font-mono text-[11px] uppercase text-slate" style={{ letterSpacing: "0.08em" }}>{k}</dt>
                <dd className="mt-1 text-[16px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
    </>
  );
}
