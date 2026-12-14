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

/** Who does a step: fixed rules, AI at the edge (reading and drafting only), or a person at the customer's firm. */
export type Actor = "System" | "AI" | "You";

/** A drawing of one step, shown as the reader scrolls. Names and files are made up. */
export interface Scene {
  title: string;
  message?: string;
  rows?: [string, ("done" | "missing" | "stop")?][];
  stamp?: string;
}

export interface Fix {
  name: string;
  steps: [Actor, string][];
  /** A message the system would draft, with made-up names. */
  draft?: string;
  /** One for each step. Only the first example on a page is told this way. */
  scenes?: Scene[];
}

export interface LandingContent {
  path: string;
  niche: NicheKey | null;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  sub: string;
  trust: string;
  work: ImageSlot;
  /** Photo behind the founder offer. */
  heroPhoto: ImageSlot;
  heroPhotoTall: ImageSlot;
  heroPhotoPhone: ImageSlot;
  offerPhoto: ImageSlot;
  /** Niche pages only. */
  pains?: { heading: string; lead: string; items: { name: string; detail: string }[] };
  /** Worked examples. They show how a workflow is built, and are never presented as a client's result. */
  fixes: { heading: string; lead: string; items: Fix[] };
  audit: { heading: string; pay: string[]; walk: string[] };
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
  "Guess, or act off the record. If the system does not understand something, it asks. Every action is logged.",
];

/** The two worked examples used on the homepage as well as on their own page. */
const timesheets: Fix = {
  name: "Timesheet to invoice",
  steps: [
    ["System", "On Monday morning, lists every worker on a booking with no timesheet in, and drafts a reminder to each one."],
    ["You", "Approve the reminders, or change them first."],
    ["AI", "Reads each timesheet that comes back, even a phone photo, and picks out the name, site, dates and hours."],
    ["System", "Checks the hours against the booking and the agreed rate, and checks that the site has signed. If the sheet says 52 hours and the booking says 45, it stops and asks."],
    ["System", "Fills in the draft invoice in your accounts software. Nobody types the hours again."],
    ["You", "Check the invoice and send it."],
  ],
  draft: "Hi Dan, we have no timesheet from you yet for last week at Mill Lane. Please reply with a photo of the signed sheet by 12 today.",
  scenes: [
    { title: "Monday morning: who has sent a timesheet?", rows: [["Priya, Dock Road", "done"], ["Tom, Mill Lane", "done"], ["Dan, Mill Lane", "missing"]] },
    { title: "Reminder to Dan", message: "Hi Dan, we have no timesheet from you yet for last week at Mill Lane. Please reply with a photo of the signed sheet by 12 today.", stamp: "Approved by you" },
    { title: "Photo from Dan", rows: [["Name: Dan", "done"], ["Site: Mill Lane", "done"], ["Dates: Monday to Friday", "done"], ["Hours: 52", "done"]] },
    { title: "Does it match the booking?", rows: [["Signed by the site", "done"], ["Rate as agreed", "done"], ["Sheet says 52 hours, booking says 45", "stop"]], stamp: "Stopped. Asking you" },
    { title: "Draft invoice: Mill Lane", rows: [["Worker: Dan", "done"], ["Hours: the number you confirmed", "done"], ["Rate: from the booking", "done"]], stamp: "Draft" },
    { title: "Invoice: Mill Lane", rows: [["Checked by you", "done"], ["Sent by you", "done"], ["Every step logged", "done"]], stamp: "Done" },
  ],
};

const records: Fix = {
  name: "Document collection",
  steps: [
    ["You", "Set the list once for each type of client. For a tax return that might be bank statements, dividend vouchers and interest certificates."],
    ["System", "Opens that checklist for each client and drafts the first request."],
    ["You", "Approve the requests, or change them first."],
    ["AI", "Reads what comes back and works out what each file is, even when it is called scan_004.pdf."],
    ["System", "Ticks it off and files it under the right client. If it cannot tell what a file is, it asks."],
    ["System", "Drafts the next reminder, listing only what is still missing."],
    ["You", "Approve that one too. Nothing goes to a client on its own."],
  ],
  draft: "Hi Sarah, thanks for the bank statements. We still need two things for your tax return: your dividend vouchers and the interest certificate for your savings. Could you reply with them by Friday?",
  scenes: [
    { title: "Your list for a tax return", rows: [["Bank statements", "missing"], ["Dividend vouchers", "missing"], ["Interest certificates", "missing"]] },
    { title: "First request to Sarah", message: "Hi Sarah, for your tax return we need three things: your bank statements, dividend vouchers and interest certificates." },
    { title: "First request to Sarah", rows: [["Read by you", "done"], ["Sent to Sarah", "done"]], stamp: "Approved by you" },
    { title: "New file from Sarah: scan_004.pdf", rows: [["Looks like: bank statements", "done"], ["Client: Sarah", "done"]] },
    { title: "Sarah's checklist", rows: [["Bank statements, filed", "done"], ["Dividend vouchers", "missing"], ["Interest certificates", "missing"]] },
    { title: "Next reminder to Sarah", message: "Hi Sarah, thanks for the bank statements. We still need two things for your tax return: your dividend vouchers and the interest certificate for your savings. Could you reply with them by Friday?" },
    { title: "Next reminder to Sarah", rows: [["Lists only what is missing", "done"], ["Every step logged", "done"]], stamp: "Approved by you" },
  ],
};

export const home: LandingContent = {
  path: "/",
  niche: null,
  title: "Software and workflow audits for UK firms | Astonto",
  description: `${siteConfig.tagline} We audit your software, AI tools and admin, then fix the first workflow. ${o.audit} audit, credited in full against it.`,
  eyebrow: "Software and workflow audits for UK firms",
  headline: "Stop paying for tools twice. Stop typing things twice.",
  sub: "We find the software you don't need and the hours your team loses to copying and chasing. Then we build the first fix, around the tools you keep.",
  trust: "You approve money and messages",
  work: images.homeWork,
  heroPhoto: images.homeHero,
  heroPhotoTall: images.homeHeroTall,
  heroPhotoPhone: images.homeHeroPhone,
  offerPhoto: images.homeOffer,
  fixes: {
    heading: "What a first fix looks like, step by step",
    lead: "One manual job, broken into small steps. Here is how we would build one for a recruitment agency and one for an accounting firm.",
    items: [
      { ...timesheets, name: "Recruitment agency: timesheet to invoice" },
      { ...records, name: "Accounting firm: collecting client records" },
    ],
  },
  audit: {
    heading: "The audit finds the waste",
    pay: [
      "Two tools that do the same job",
      "Licences for people who have left or never log in",
      "AI tools bought separately by different people",
      "Add-ons for something your main system already does",
    ],
    walk: [
      "Details typed into more than one system",
      "Documents and replies chased by hand",
      "Spreadsheets kept because two tools do not talk",
    ],
  },
  approval: "Someone on your team approves anything that touches money or a customer before it happens.",
  wont: ["Move money or message a customer without a person approving it.", ...wontEverywhere],
  tools: "The ones you already use, such as your inbox, spreadsheets, CRM and accounts software. The workflow is built around them. Tell us what you run on the call and we will say if something cannot be connected.",
  january: `The audit is our work, not yours. We need one short intake call from you, then audits are delivered in ${o.delivery} in weekly batches, in the order slots are booked.`,
  jobExample: "For example: copying orders from email into our system",
};

export const constructionRecruitment: LandingContent = {
  path: "/construction-recruitment",
  niche: "construction-recruitment",
  title: "Less paper chasing for construction recruiters | Astonto",
  description: `CSCS cards, right-to-work documents and timesheets chased by hand? We audit the waste, then fix the first workflow. ${o.audit} audit, credited in full.`,
  eyebrow: "For construction recruitment agencies",
  headline: "Stop paying for tools twice. Stop chasing paper by hand.",
  sub: "We find the software your agency doesn't need and the hours consultants lose to documents, phone calls and re-typing. Then we build the first fix, around the tools you keep.",
  trust: "You approve every message",
  work: images.constructionWork,
  heroPhoto: images.constructionHero,
  heroPhotoTall: images.constructionHeroTall,
  heroPhotoPhone: images.constructionHeroPhone,
  offerPhoto: images.constructionOffer,
  pains: {
    heading: "Where recruitment agencies lose hours and money",
      lead: "You hired consultants to build relationships and place people. Copying, chasing and re-typing is not a good use of them.",
    items: [
      { name: "CSCS and right-to-work documents chased by hand", detail: "Ask for a photo of the card, check the expiry date, save it, then do it again for the share code or passport. A card that has run out can go unnoticed until the site gate." },
      { name: "Availability checked by phone and spreadsheet", detail: "A site wants four dryliners on Monday, so someone rings down a list that was last updated a fortnight ago." },
      { name: "CVs reformatted one by one", detail: "Paste into the agency template, take out the phone number, fix the dates, save as PDF, repeat." },
      { name: "Timesheets chased, then re-typed for invoicing", detail: "They arrive as photos, PDFs and emails. The hours go into the CRM, then into the invoice." },
      { name: "Job boards and CRM add-ons paid for twice", detail: "A CV parser in the CRM and another on its own subscription. A texting add-on next to a separate texting tool." },
    ],
  },
  fixes: {
    heading: "First fixes for recruitment agencies, step by step",
    lead: "The audit names the job that costs you most. If it is one of these, this is how we would build it.",
    items: [
      timesheets,
      {
        name: "Compliance-document chasing",
        steps: [
          ["System", "Keeps one list for every worker: card type, card expiry, the date of the right-to-work check, and any follow-up date."],
          ["System", "Flags what is missing or about to run out, and drafts the message asking for it."],
          ["You", "Approve the message."],
          ["AI", "Reads the photo that comes back and picks out the name, card number and expiry date."],
          ["You", "Do the card check and the right-to-work check yourself. The system does not decide who can work."],
          ["System", "Files the copy with the date of your check, and sets the next reminder."],
        ],
        draft: "Hi Dan, your CSCS card runs out on 12 March. Please send a photo of the new one, front and back, before then.",
      },
      {
        name: "Availability checks",
        steps: [
          ["You", "Enter the job: trade, site, start date and how many people."],
          ["System", "Lists everyone you have tagged with that trade, and shows whose documents need attention. It does not rank anyone or leave anyone out."],
          ["System", "Drafts the message asking who is free."],
          ["You", "Choose who gets it, and approve it."],
          ["AI", "Reads the replies, such as \"yes but not till Wednesday\", and notes the date."],
          ["System", "Puts every answer in one list, so you ring the people you want to place."],
        ],
        draft: "Hi Dan, we have drylining work at Mill Lane from Monday 1 March. Are you free? Reply yes, no, or the date you could start.",
      },
      {
        name: "CV formatting",
        steps: [
          ["AI", "Reads the CV, in Word or PDF, and picks out jobs, dates, tickets and qualifications."],
          ["System", "Puts them into your agency's template, in the same order every time, and takes out contact details if that is your rule."],
          ["System", "Marks gaps, such as a job with no end date. It does not fill them in."],
          ["You", "Check it against the original and send it."],
        ],
      },
    ],
  },
  audit: {
    heading: "What the audit checks in a recruitment agency",
    pay: [
      "Job boards: which ones your consultants use, and which overlap",
      "The CRM and every add-on: CV parsing, texting, e-signing, reporting",
      "Compliance, timesheet and payroll tools that each hold the same worker's details",
      "AI tools that consultants have signed up to on their own",
    ],
    walk: [
      "One worker, from first call to first shift",
      "One timesheet, from site to sent invoice",
      "One vacancy, from the client's call to CVs sent",
    ],
  },
  approval: "A person at your agency approves every message to a candidate or a client, and anything that touches money.",
  wont: [
    "Rank or reject candidates. Your consultants make those decisions.",
    "Promise placements, fill rates or a supply of candidates.",
    ...wontEverywhere,
  ],
  tools: "The CRM, job boards, spreadsheets and accounts software you already use. The workflow is built around them. Tell us what you run on the call, for example Bullhorn, Vincere, Xero or Sage, and we will say if something cannot be connected.",
  january: `The audit is our work, not your consultants'. We need one short intake call from you, then audits are delivered in ${o.delivery} in weekly batches, in the order slots are booked.`,
  jobExample: "For example: chasing timesheets every Monday",
};

export const accountants: LandingContent = {
  path: "/accountants",
  niche: "accountants",
  title: "Software and admin audits for accounting firms | Astonto",
  description: `Paying for tools twice and chasing records by hand? We audit the waste, then fix the first workflow. ${o.audit} audit, credited in full.`,
  eyebrow: "For accounting and bookkeeping firms",
  headline: "Stop paying for tools twice. Stop chasing records by hand.",
  sub: "We find the software your firm doesn't need and the hours your team loses to copying and chasing. Then we build the first fix, around the tools you keep.",
  trust: "You approve money and messages",
  work: images.accountantsWork,
  heroPhoto: images.accountantsHero,
  heroPhotoTall: images.accountantsHeroTall,
  heroPhotoPhone: images.accountantsHeroPhone,
  offerPhoto: images.accountantsOffer,
  pains: {
    heading: "Where accounting firms lose hours and money",
      lead: "You hired people to look after clients and their numbers. Copying and chasing is not a good use of them.",
    items: [
      { name: "Practice, payroll, signing and onboarding tools that overlap", detail: "Practice software that already sends reminders and collects signatures, next to a separate subscription for each." },
      { name: "Client information chased by email", detail: "The same request sent three times, because nobody can see what has already arrived. For clients in Making Tax Digital for Income Tax, there is now an update due every quarter." },
      { name: "The same data copied between systems", detail: "A new client's name, address, UTR and year end typed into the practice software, the accounts package, payroll and the ID check." },
      { name: "Invoices chased by hand", detail: "Check the bank, work out who is late, look up what was said last time, write the email." },
    ],
  },
  fixes: {
    heading: "First fixes for accounting firms, step by step",
    lead: "The audit names the job that costs you most. If it is one of these, this is how we would build it.",
    items: [
      records,
      {
        name: "Client onboarding chasing",
        steps: [
          ["System", "Opens a checklist for each new client: engagement letter, ID documents, previous accountant's details, HMRC authorisation."],
          ["System", "Drafts one message covering everything still missing, instead of four separate ones."],
          ["You", "Approve the message."],
          ["AI", "Reads the replies and picks out details such as the UTR, company number and year end."],
          ["System", "Enters those details in each system that needs them. If two documents disagree, it stops and asks."],
          ["You", "Do the anti-money-laundering checks and decide whether to take the client on."],
        ],
        draft: "Hi Sarah, we have your signed engagement letter, thank you. To get started we still need a copy of your passport and your previous accountant's email address.",
      },
      {
        name: "Invoice chasing",
        steps: [
          ["System", "Compares unpaid invoices with the payments that have come in."],
          ["System", "Drafts a reminder on the days you choose, for example 7 and 21 days late, and skips any client you have put on hold."],
          ["You", "Approve each reminder."],
          ["AI", "Reads the reply and tells \"paid yesterday\" from \"I have a question about this bill\"."],
          ["System", "Stops the reminders and passes the question to the right person."],
        ],
        draft: "Hi Sarah, invoice 1042 was due on 8 January and we cannot see a payment yet. If you have already sent it, please ignore this. If something is not right, reply and tell me.",
      },
      {
        name: "Reporting-pack assembly",
        steps: [
          ["System", "On the date you set, pulls the profit and loss, balance sheet and aged debtors from the accounts package."],
          ["System", "Checks that the figures agree with each other and that nothing is missing. If something is, it asks."],
          ["System", "Puts them into your template, in the same order every month."],
          ["AI", "Drafts a short commentary from those figures, clearly marked as a draft."],
          ["You", "Review the pack, rewrite what you want, and send it."],
        ],
      },
    ],
  },
  audit: {
    heading: "What the audit checks in an accounting firm",
    pay: [
      "Practice software, e-signing, document requests and reminders that overlap",
      "Receipt-capture and bookkeeping licences for clients who have left",
      "Payroll, and the tools that feed it",
      "AI tools that staff have signed up to on their own",
    ],
    walk: [
      "One new client, from first email to first piece of work",
      "One tax return, from first request to sign-off",
      "One late invoice, from due date to paid",
    ],
  },
  approval: "A person at your firm approves every client message and anything that touches money.",
  wont: wontEverywhere,
  tools: "The practice, payroll, signing and onboarding tools you already use. The workflow is built around them. Tell us what you run on the call, for example Xero, Sage, IRIS or Dext, and we will say if something cannot be connected.",
  january: `We know what January is like for you. The audit is our work, not yours. We need one short intake call from your firm, then audits are delivered in ${o.delivery} in weekly batches, in the order slots are booked.`,
  jobExample: "For example: chasing clients for records",
};

export const landingPages = [home, constructionRecruitment, accountants];

/** The same nine questions on every page. Only the tools and approval answers change by reader. */
export const faqsFor = (page: LandingContent): { question: string; answer: string }[] => [
  {
    question: `What does the ${o.audit} buy?`,
    answer: `An audit of what you pay for in software and AI tools, and where your team loses hours to manual work. It shows what you pay for twice or do not use, which manual jobs cost you most, and the one to fix first. The ${o.audit} is credited in full against your first workflow.`,
  },
  {
    question: "What happens after the audit?",
    answer: `You pick one named job from it, and we build that workflow for the tools you already use. The audit and the workflow are both delivered in ${o.delivery}, in the order slots are booked. Work beyond that one job is quoted separately.`,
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
    answer: `Audits are delivered in weekly batches and workflows are built in the order slots are booked, all in ${o.delivery}, so we limit how many we take on.`,
  },
  {
    question: "What happens after 31 December?",
    answer: `The audit is ${o.standardAudit}. That also applies once the ${o.slots} slots are gone. For the founder price, your ${o.audit} must be paid and cleared by ${o.deadline}.`,
  },
];

/** Splits a headline into its sentences, so each can start on a new line. */
export const sentences = (text: string) => text.split(/(?<=\.) /);
