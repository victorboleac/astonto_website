export const siteConfig = {
  /** Brand name in sentences and structured data. The header wordmark is set in capitals. */
  name: "Astonto",
  legalName: "ASTONTO LTD",
  companyNumber: "17320644",
  registeredIn: "England and Wales",
  incorporated: "2026-07-04",
  companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/company/17320644",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://astonto.com",
  /** The positioning sentence. Used across the site, in metadata and in llms.txt. */
  pitch:
    "Astonto cuts what accounting and bookkeeping firms pay for software, then builds one AI workflow in 90 days.",
  promise:
    "Rules do the work. AI reads messy documents and drafts. Someone on your team approves anything that touches money or clients. Every action is logged.",
  description:
    "Astonto audits what your accounting firm pays for, removes overlapping tools and rebuilds the work in a cheaper stack, then builds one AI workflow in 90 days.",
  address: {
    street: "66 Paul Street",
    city: "London",
    postcode: "EC2A 4NA",
    country: "England",
    countryCode: "GB",
    fullAddress: "66 Paul Street, London, EC2A 4NA, England",
  },
  contact: {
    telephone: "+44 7845 580266",
    telephoneClean: "+447845580266",
    email: "hello@astonto.com",
    notificationEmail: process.env.CONTACT_NOTIFICATION_EMAIL || "hello@astonto.com",
  },
  founder: {
    name: "Victor Boleac",
    firstName: "Victor",
    jobTitle: "Founder",
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/astonto/",
  },
  /** Set when Victor supplies a booking link. While empty, the pages use the form. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
};
