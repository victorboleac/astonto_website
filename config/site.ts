export const siteConfig = {
  name: "ASTONTO",
  legalName: "ASTONTO LTD",
  companyNumber: "17320644",
  registeredIn: "England and Wales",
  incorporated: "2026-07-04",
  companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/company/17320644",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://astonto.com",
  serviceCategory: "AI Search Visibility",
  methodology: "PULSE Method",
  reportedResult: "PULSE Score",
  tagline: "Be the business AI recommends.",
  description:
    "Independent AI research company studying how large language models and AI recommendation systems interpret information, select sources, compare alternatives and form recommendations.",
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
    notificationEmail: process.env.CONTACT_NOTIFICATION_EMAIL || "hello@astonto.com",
  },
  related: {
    groportune: "https://groportune.com",
    softgenix: "https://softgenix.uk",
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/astonto/",
  },
};
