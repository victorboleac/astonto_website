/** Server-side checks for the audit and contact forms. Shared by the API route and its tests. */
export interface Enquiry {
  fullName: string;
  company: string;
  service: string;
  staffSize: string;
  manualWork: string;
  workEmail: string;
  telephone: string;
  consent: boolean;
}

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export function parseEnquiry(body: Record<string, unknown>): { ok: true; enquiry: Enquiry } | { ok: false; errors: Record<string, string> } {
  const enquiry: Enquiry = {
    fullName: clean(body.fullName, 120),
    company: clean(body.company, 160),
    service: clean(body.service, 60),
    staffSize: clean(body.staffSize, 40),
    manualWork: clean(body.manualWork, 4000),
    workEmail: clean(body.workEmail, 200),
    telephone: clean(body.telephone, 40),
    consent: body.consent === true || body.consent === "true" || body.consent === "on",
  };

  const errors: Record<string, string> = {};
  if (!enquiry.fullName) errors.fullName = "Enter your name.";
  if (!enquiry.company) errors.company = "Enter your firm's name.";
  if (!enquiry.service) errors.service = "Choose what you are interested in.";
  if (!enquiry.staffSize) errors.staffSize = "Choose your staff size.";
  if (!enquiry.manualWork) errors.manualWork = "Tell us what you want to fix.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.workEmail)) errors.workEmail = "Enter an email address, like name@company.co.uk.";
  if (enquiry.telephone && !/^[+()\d][\d\s()+-]{5,}$/.test(enquiry.telephone)) errors.telephone = "Enter a phone number, or leave it blank.";
  if (!enquiry.consent) errors.consent = "Tick the box so we can reply to you.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, enquiry };
}
