/**
 * Copy for the accounting-firm site. Facts come from Victor's brief of 9 December 2026.
 * Nothing here is a client result. Example figures in product mock-ups are labelled as examples.
 * A missing fact is written "[TODO: ...]" and rendered as a visible marker.
 */
import type { Region } from "@config/pricing";
import { FOUNDER_OFFER } from "@config/offer";

export const audience: Record<Region, { line: string; revenue: string }> = {
  uk: { line: "Accounting and bookkeeping firms, 15–50 staff, £1m–£5m revenue.", revenue: "£1m–£5m" },
  us: { line: "Accounting and bookkeeping firms, 15–50 staff, $1m–$5m revenue.", revenue: "$1m–$5m" },
};

/** Facts, not claims: what the offer is. */
export const facts = [
  { value: "2", label: "Services. One cuts cost, one builds." },
  { value: "90", label: "Days to build one workflow." },
  { value: "1", label: "Stack report every month." },
  { value: "15–50", label: "Staff in the firms we work with." },
];

export const services = {
  shrinker: {
    n: "01",
    name: "Stack Shrinker + AI Spend Audit",
    short: "Pay for fewer tools.",
    href: "/stack-shrinker",
    body: "We audit what your firm pays for, remove the tools that overlap, and rebuild the workflow in a cheaper stack. Then a monthly report: what you run, what it costs, what to remove.",
    points: [
      "Every subscription, seat and AI tool, in one list",
      "Overlaps and unused seats marked for removal",
      "The workflow rebuilt in the cheaper stack",
      "A monthly report so the stack stays small",
    ],
    chips: ["Audit", "Remove", "Rebuild", "Report"],
  },
  studio: {
    n: "02",
    name: "AI Implementation Studio",
    short: "Build one workflow properly.",
    href: "/implementation-studio",
    body: "Pick one workflow and we build it in 90 days. For an accounting firm that could be client onboarding, bookkeeping, invoicing, chasing or reporting.",
    points: [
      "One workflow, chosen with you",
      "Built and tested in 90 days",
      "AI reads and drafts, your team approves",
      "Every step logged",
    ],
    chips: ["Onboarding", "Bookkeeping", "Invoice", "Chase", "Report"],
  },
};

/** The example accounting workflow, end to end. */
export const workflow = [
  { key: "onboarding", title: "Client onboarding", does: "Engagement letter, ID checks and the documents you need, requested and tracked in one place." },
  { key: "bookkeeping", title: "Bookkeeping", does: "Receipts and statements read, matched and coded to your rules. Anything unclear goes to a person." },
  { key: "invoice", title: "Invoice", does: "Invoices built from the work done, checked against the engagement, approved before they go." },
  { key: "chase", title: "Chase", does: "Missing documents and unpaid invoices chased on the schedule you set, in your firm's words." },
  { key: "report", title: "Report", does: "A monthly pack for each client, drafted from the books and reviewed by your team." },
];

/** What the audit looks at. Kinds of software, not brand names. */
export const toolKinds = [
  ["Pm", "Practice management"],
  ["Lg", "Accounting ledger"],
  ["Bf", "Bank feeds"],
  ["Rc", "Receipt capture"],
  ["Es", "E-signature"],
  ["Cp", "Client portal"],
  ["Em", "Email"],
  ["Ca", "Calendar"],
  ["Py", "Payments"],
  ["Ss", "Spreadsheets"],
  ["Ds", "Document storage"],
  ["Ai", "AI assistant seats"],
] as const;

export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: "Who is Astonto for?",
    answer:
      "UK accounting and bookkeeping firms with 15–50 staff and £1m–£5m revenue.",
  },
  {
    question: "What is the difference between the two services?",
    answer:
      "Stack Shrinker cuts what you pay for software and keeps it down with a monthly report. AI Implementation Studio builds one workflow in 90 days. You can buy either on its own.",
  },
  {
    question: "Which workflow should we start with?",
    answer:
      "The one that takes your team the most hours. For most accounting firms that is client onboarding, bookkeeping, invoicing, chasing or month-end reporting. We pick it with you.",
  },
  {
    question: "Will AI send anything to our clients on its own?",
    answer:
      "No. AI reads documents and writes drafts. Someone on your team approves anything that touches money or clients before it goes out, and every action is logged.",
  },
  {
    question: "Do we have to change our accounting software?",
    answer:
      "No. We work with what you have. A tool is only replaced when the audit shows a cheaper one does the same job, and you agree to the change.",
  },
];

export const staffSizes = ["Under 15", "15–50", "More than 50"];
export const serviceChoices = FOUNDER_OFFER
  ? ["Founder Offer (audit + first workflow, £1,000)", "Standard AI Spend Audit", "Not sure yet"]
  : ["AI Spend Audit", "AI Implementation Studio", "Not sure yet"];
