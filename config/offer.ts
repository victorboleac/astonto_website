/**
 * The founder offer. Every price and date on the site comes from here, so the pages cannot disagree.
 * Change it only when Victor says so in writing.
 */
export const offer = {
  slots: 20,
  audit: "£500",
  balance: "£500",
  total: "£1,000",
  standardAudit: "£1,500",
  deadline: "31 December 2026",
  /** ISO date, for structured data. */
  deadlineISO: "2026-12-31",
  /** Both the audit and the first workflow, in the order slots are booked. */
  delivery: "January 2027",
};

/** The only call to action on the site. */
export const CTA = "Book a 15-minute call";
