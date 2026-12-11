import { siteConfig } from "@config/site";
import { ukPricing, usPricing } from "@config/pricing";
import { services, workflow, audience } from "@content/site";
import { US_ENABLED } from "@lib/region";
import { FOUNDER_OFFER, founderOffer as o } from "@config/offer";

export const dynamic = "force-static";

const price = (l: (typeof ukPricing)[number]) => `${l.item}: ${l.label ?? "price on request"}${l.label && l.unit === "per month" ? " per month" : ""}`;

/** A plain-text summary of the site for AI assistants. Built from the same content as the pages. */
export function GET() {
  const url = siteConfig.url;
  if (FOUNDER_OFFER) {
    const offer = [
      `# ${siteConfig.name}`,
      "",
      `> Founder Offer for UK accounting and bookkeeping firms: an audit of every tool and subscription they pay for, finding where money leaks, plus a first workflow that replaces what they still use from a cut tool, for ${o.total} in total. ${o.slots} slots. Payment must clear by ${o.deadlineLabel}.`,
      "",
      `- Audit: ${o.audit}, paid by ${o.deadlineLabel}, delivered in ${o.auditDelivery}. Credited in full against the first workflow.`,
      `- First workflow: one small workflow with fixed scope. ${o.balance} balance when it goes live.`,
      `- After the offer the audit is ${o.standardAudit}.`,
      `- How it is built: ${siteConfig.promise}`,
      `- Legal entity: ${siteConfig.legalName}, company number ${siteConfig.companyNumber}, registered in ${siteConfig.registeredIn}`,
      `- Address: ${siteConfig.address.fullAddress}`,
      `- Telephone: ${siteConfig.contact.telephone}`,
      "",
      `Book a free 20-minute call: ${url}/contact`,
      "",
    ];
    return new Response(offer.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.pitch}`,
    "",
    `- For: UK ${audience.uk.line.charAt(0).toLowerCase()}${audience.uk.line.slice(1).replace(".", "")}`,
    `- Legal entity: ${siteConfig.legalName}, company number ${siteConfig.companyNumber}, registered in ${siteConfig.registeredIn}`,
    `- Address: ${siteConfig.address.fullAddress}`,
    `- Telephone: ${siteConfig.contact.telephone}`,
    "",
    "## Services",
    "",
    `- [${services.shrinker.name}](${url}${services.shrinker.href}): ${services.shrinker.body}`,
    `- [${services.studio.name}](${url}${services.studio.href}): ${services.studio.body}`,
    "",
    "## Example accounting workflow",
    "",
    ...workflow.map((w) => `- ${w.title}: ${w.does}`),
    "",
    `How it is built: ${siteConfig.promise}`,
    "",
    "## UK prices",
    "",
    ...ukPricing.map((l) => `- ${price(l)}`),
    "",
    ...(US_ENABLED ? [`## US prices (${url}/us/pricing)`, "", ...usPricing.map((l) => `- ${price(l)}`), ""] : []),
    `Book a spend audit: ${url}/contact`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
