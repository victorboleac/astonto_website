export const siteConfig = {
  /** Brand name in sentences and structured data. The header wordmark is set in capitals. */
  name: "Astonto",
  legalName: "Astonto Ltd",
  companyNumber: "17320644",
  registeredIn: "England and Wales",
  incorporated: "2026-07-04",
  companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/company/17320644",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://astonto.com",
  /** The short line used around the site, in search and when a page is shared. */
  tagline: "Fewer tools. Less manual work.",
  /** The one description of the business, word for word the same on the homepage, in search and for AI assistants. */
  description:
    "Astonto audits what your business pays for in software and AI tools, where your team loses hours to manual copying and chasing, then builds the first fix for you.",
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
};
