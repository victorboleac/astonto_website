import { siteConfig } from "@config/site";
import { CTA, offer as o } from "@config/offer";
import { accountants, constructionRecruitment, faqsFor, home } from "@content/pages";

export const dynamic = "force-static";

/** A plain-text summary of the site for AI assistants. Built from the same content as the pages. */
export function GET() {
  const url = siteConfig.url;
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline} ${siteConfig.description}`,
    "",
    "## Founder offer",
    `- ${o.slots} slots. Audit ${o.audit}, paid and cleared by ${o.deadline}, credited in full against the first workflow.`,
    `- Audit and first workflow: ${o.total} in total. The balance of ${o.balance} is due when the workflow starts.`,
    `- After ${o.deadline}, or once the slots are gone, the audit is ${o.standardAudit}.`,
    `- ${CTA}: ${url}/#book`,
    "",
    "## Pages",
    `- [Home](${url}/)`,
    `- [Construction recruitment agencies](${url}${constructionRecruitment.path})`,
    `- [Accounting and bookkeeping firms](${url}${accountants.path})`,
    "",
    "## Example workflows (how one is built, not client results)",
    ...[constructionRecruitment, accountants].flatMap((page) =>
      page.fixes.items.map((f) => `- ${f.name}: ${f.steps.map(([who, text]) => `${who}: ${text}`).join(" ")}`)
    ),
    "",
    "## Questions",
    ...faqsFor(home).map((f) => `- ${f.question} ${f.answer}`),
    "",
    `${siteConfig.legalName}, company number ${siteConfig.companyNumber}, ${siteConfig.address.fullAddress}.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
