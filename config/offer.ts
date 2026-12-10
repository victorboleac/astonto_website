/**
 * The Founder Offer: the launch offer from Victor's business plan (December 2026).
 * While FOUNDER_OFFER is true the site is the offer page only: the service and pricing pages
 * redirect to it (see next.config.mjs, keep the two flags in step).
 * Turn it off after 31 December 2026 to bring back the standard site.
 */
export const FOUNDER_OFFER = true;

export const founderOffer = {
  name: "Founder Offer",
  slots: 20,
  /** Payment must clear by the end of 31 December 2026, London time (GMT in winter). */
  deadline: "2026-12-31T23:59:59Z",
  deadlineLabel: "31 December 2026",
  audit: "£500",
  balance: "£500",
  total: "£1,000",
  standardAudit: "£1,500",
  auditDelivery: "January 2027",
};
