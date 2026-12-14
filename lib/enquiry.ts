/** Checks for the booking form. Shared by the API route and its tests. */
export interface Enquiry {
  fullName: string;
  company: string;
  contact: string;
  niche: string;
  manualJob: string;
}

export const nicheValues = ["construction-recruitment", "accountants", "other"];

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => /^[+()\d][\d\s()+-]+$/.test(v) && v.replace(/\D/g, "").length >= 9 && v.replace(/\D/g, "").length <= 15;

export function parseEnquiry(body: Record<string, unknown>): { ok: true; enquiry: Enquiry } | { ok: false; errors: Record<string, string> } {
  const enquiry: Enquiry = {
    fullName: clean(body.fullName, 120),
    company: clean(body.company, 160),
    contact: clean(body.contact, 200),
    niche: clean(body.niche, 40),
    manualJob: clean(body.manualJob, 300),
  };

  const errors: Record<string, string> = {};
  if (!enquiry.fullName) errors.fullName = "Enter your name.";
  if (!enquiry.company) errors.company = "Enter your firm's name.";
  if (!isEmail(enquiry.contact) && !isPhone(enquiry.contact)) errors.contact = "Enter an email address or a phone number, so we can reply.";
  if (!nicheValues.includes(enquiry.niche)) errors.niche = "Choose the type of firm.";
  if (!enquiry.manualJob) errors.manualJob = "Name the manual job that hurts most. One line is enough.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, enquiry };
}
