/**
 * Page copy, from Victor's project brief. Headlines and subheadings are his words.
 * Nothing here is a client result, and nothing here may become one without a real client.
 */
import { offer as o } from "@config/offer";
import { siteConfig } from "@config/site";
import { images, type ImageSlot } from "@config/images";

export type NicheKey = "construction-recruitment" | "accountants" | "other";

/** Options in the booking form. */
export const niches: { value: NicheKey; label: string }[] = [
  { value: "construction-recruitment", label: "Construction recruitment" },
  { value: "accountants", label: "Accounting or bookkeeping" },
  { value: "other", label: "Something else" },
];

export interface LandingContent {
  path: string;
  niche: NicheKey | null;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  sub: string;
  trust: string;
  hero: ImageSlot;
  work: ImageSlot;
  /** Niche pages only. */
  pains?: { heading: string; lead: string; items: string[] };
  fixes?: { heading: string; lead: string; items: { name: string; does: string }[] };
  /** Who signs off, in this reader's words. */
  approval: string;
  wont: string[];
  tools: string;
  january: string;
  jobExample: string;
}

const wontEverywhere = [
  "Sell you a chatbot or an AI receptionist.",
  "Let AI run your operations. Fixed rules do the work, the same way every time. AI reads messy input and drafts.",
  "Let the system guess. If it does not understand something, it asks.",
  "Do anything off the record. Every action is logged.",
];

export const home: LandingContent = {
  path: "/",
  niche: null,
  title: "Software and workflow audits for UK firms | Astonto",
  description: `We audit your software, AI tools and manual work, then fix the first workflow. ${o.audit} audit, credited in full against it. ${o.slots} founder slots.`,
  eyebrow: "Software and workflow audits for UK firms",
  headline: "Find the waste. Recover the hours. Fix the first workflow.",
  sub: siteConfig.description,
  trust: "A person on your team approves anything that touches money or a customer.",
  hero: images.homeHero,
  work: images.homeWork,
  approval: "Someone on your team approves anything that touches money or a customer before it happens.",
  wont: ["Move money or message a customer without a person approving it.", ...wontEverywhere],
  tools: "The ones you already use. The workflow is built around them. Tell us what you run on the call and we will say if something cannot be connected.",
  january: `The audit is our work, not yours. We need one short intake call from you, then audits are delivered in ${o.auditDelivery} in weekly batches.`,
  jobExample: "For example: copying orders from email into our system",
};

export const constructionRecruitment: LandingContent = {
  path: "/construction-recruitment",
  niche: "construction-recruitment",
  title: "Less paper chasing for construction recruiters | Astonto",
  description: `CSCS cards, right-to-work documents and timesheets chased by hand? We audit the waste, then fix the first workflow. ${o.audit} audit, credited in full.`,
  eyebrow: "For construction recruitment agencies",
  headline: "Your consultants should be placing people, not chasing paper.",
  sub: "Astonto finds what your agency pays for twice and where consultants lose hours to documents, phone calls and re-typing, then builds the first fix for you.",
  trust: "A person approves every message to a candidate or a client.",
  hero: images.constructionHero,
  work: images.constructionWork,
  pains: {
    heading: "Where the hours and the money go",
      lead: "You hired consultants to build relationships and place people. Copying, chasing and re-typing is not a good use of them.",
    items: [
      "CSCS and right-to-work documents chased by hand",
      "Availability checked by phone and spreadsheet",
      "CVs reformatted one by one",
      "Timesheets chased, then re-typed for invoicing",
      "Job boards and CRM add-ons paid for twice",
    ],
  },
  fixes: {
    heading: "What the first fix could be",
    lead: "The audit names the job that costs you most. These are the kind of jobs we mean.",
    items: [
      { name: "Compliance-document chasing", does: "See who is missing a CSCS card or right-to-work document, with the reminder drafted and ready to approve." },
      { name: "Availability checks", does: "Draft the message asking who is free, for a person to approve, then put the replies in one list." },
      { name: "Timesheet to invoice", does: "Turn timesheets into draft invoices without re-typing them. A person approves each invoice before it goes out." },
      { name: "CV formatting", does: "Put a CV into your agency's template, ready for a consultant to check." },
    ],
  },
  approval: "A person at your agency approves every message to a candidate or a client, and anything that touches money.",
  wont: [
    "Rank or reject candidates. Your consultants make those decisions.",
    "Promise placements, fill rates or a supply of candidates.",
    "Message a candidate or a client without a person approving it.",
    ...wontEverywhere,
  ],
  tools: "The CRM, job boards, spreadsheets and invoicing you already use. The workflow is built around them. Tell us what you run on the call and we will say if something cannot be connected.",
  january: `The audit is our work, not your consultants'. We need one short intake call from you, then audits are delivered in ${o.auditDelivery} in weekly batches.`,
  jobExample: "For example: chasing timesheets every Monday",
};

export const accountants: LandingContent = {
  path: "/accountants",
  niche: "accountants",
  title: "Software and admin audits for accounting firms | Astonto",
  description: `Paying for tools twice, while your team copies and chases? We audit the waste, then fix the first workflow. ${o.audit} audit, credited in full.`,
  eyebrow: "For accounting and bookkeeping firms",
  headline: "Paying for tools twice, while your team copies and chases?",
  sub: "Astonto finds the tools in your firm that do the same job and the hours lost to copying and chasing, then builds the first fix for you.",
  trust: "A person approves every client message and anything that touches money.",
  hero: images.accountantsHero,
  work: images.accountantsWork,
  pains: {
    heading: "Where the hours and the money go",
      lead: "You hired people to look after clients and their numbers. Copying and chasing is not a good use of them.",
    items: [
      "Practice, payroll, signing and onboarding tools that overlap",
      "Client information chased by email",
      "The same data copied between systems",
      "Invoices chased by hand",
    ],
  },
  fixes: {
    heading: "What the first fix could be",
    lead: "The audit names the job that costs you most. These are the kind of jobs we mean.",
    items: [
      { name: "Client onboarding chasing", does: "See what each new client still owes you, with the reminder drafted and ready to approve." },
      { name: "Document collection", does: "Draft the request for records, for a person to approve, then track what has arrived and what has not." },
      { name: "Invoice chasing", does: "Draft reminders for unpaid invoices on the days you choose, for a person to approve." },
      { name: "Reporting-pack assembly", does: "Pull the figures and files for a client's pack into one place, ready to review." },
    ],
  },
  approval: "A person at your firm approves every client message and anything that touches money.",
  wont: ["Message a client or move money without a person approving it.", ...wontEverywhere],
  tools: "The practice, payroll, signing and onboarding tools you already use. The workflow is built around them. Tell us what you run on the call and we will say if something cannot be connected.",
  january: `We know what January is like for you. The audit is our work, not yours. We need one short intake call from your firm, then audits are delivered in ${o.auditDelivery} in weekly batches.`,
  jobExample: "For example: chasing clients for records",
};

export const landingPages = [home, constructionRecruitment, accountants];

/** The same nine questions on every page. Only the tools and approval answers change by reader. */
export const faqsFor = (page: LandingContent): { question: string; answer: string }[] => [
  {
    question: `What does the ${o.audit} buy?`,
    answer: `An audit of what you pay for in software and AI tools, and where your team loses hours to manual work. It names the jobs worth fixing. The ${o.audit} is credited in full against your first workflow.`,
  },
  {
    question: "What happens after the audit?",
    answer: `You pick one named job from it, and we build that workflow for the tools you already use. Workflows start in slot order, running into ${o.workflowsUntil}. Work beyond that one job is quoted separately.`,
  },
  {
    question: "What if we do not proceed?",
    answer: `You keep the audit and owe nothing more. The other ${o.balance} is only due if your workflow starts. If you want any other terms confirmed, ask on the call before you pay.`,
  },
  {
    question: "When is the balance due?",
    answer: `When your first workflow starts. It is ${o.balance}, which makes ${o.total} in total with the audit.`,
  },
  {
    question: "What do you need from us?",
    answer: `${page.january} If we need anything else, such as a list of your subscriptions, we agree it on that call.`,
  },
  { question: "Which tools?", answer: page.tools },
  {
    question: "Who approves messages and money?",
    answer: `You do. ${page.approval} Every action is logged.`,
  },
  {
    question: `Why ${o.slots} slots?`,
    answer: "Audits are delivered in weekly batches and workflows are built in slot order, so we limit how many we take on.",
  },
  {
    question: "What happens after 31 December?",
    answer: `The audit is ${o.standardAudit}. That also applies once the ${o.slots} slots are gone. For the founder price, your ${o.audit} must be paid and cleared by ${o.deadline}.`,
  },
];
