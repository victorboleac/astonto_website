import { siteConfig } from "@config/site";
import { offer } from "@config/offer";

const sameAs = () =>
  [siteConfig.social.linkedin, siteConfig.companiesHouseUrl].filter(Boolean);

/** The company, as both an Organization and a LocalBusiness, on every page. */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon-512.png`,
    image: `${siteConfig.url}/opengraph-image`,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postcode,
      addressCountry: siteConfig.address.countryCode,
    },
    telephone: siteConfig.contact.telephone,
    email: siteConfig.contact.email,
    foundingDate: siteConfig.incorporated,
    founder: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#founder`,
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.jobTitle,
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Companies House company number",
      value: siteConfig.companyNumber,
    },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    sameAs: sameAs(),
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-GB",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function getWebPageSchema(name: string, description: string, path: string) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.item.startsWith("http") ? it.item : `${siteConfig.url}${it.item}`,
    })),
  };
}

/** The audit at its founder price, as one page offers it. */
export function getAuditServiceSchema(page: { path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}${page.path}#service`,
    name: "Software and workflow audit",
    description: page.description,
    url: `${siteConfig.url}${page.path}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    offers: {
      "@type": "Offer",
      price: Number(offer.audit.replace(/\D/g, "")),
      priceCurrency: "GBP",
      priceValidUntil: offer.deadlineISO,
    },
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
