import { siteConfig } from "@config/site";

const sameAs = () =>
  [siteConfig.social.linkedin, siteConfig.companiesHouseUrl].filter(Boolean);

/** The company, as both an Organization and a LocalBusiness, on every page. */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: "Astonto Ltd",
    alternateName: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon.svg`,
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
    areaServed: [
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
    ],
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

interface PricedLine {
  item: string;
  low: number | null;
  high: number | null;
  unit: "one-off" | "per month";
}

const offer = (line: PricedLine, currency: "GBP" | "USD", country: string) => ({
  "@type": line.low === line.high ? "Offer" : "AggregateOffer",
  name: `${line.item} (${country})`,
  priceCurrency: currency,
  ...(line.low === line.high ? { price: line.low } : { lowPrice: line.low, highPrice: line.high }),
  ...(line.unit === "per month" ? { description: "Per month" } : {}),
  eligibleRegion: { "@type": "Country", name: country },
});

/** One Astonto service with its published prices for one region. Prices come from config/pricing.ts. */
export function getServiceSchema(service: {
  name: string;
  description: string;
  path: string;
  lines: PricedLine[];
  region: "uk" | "us";
}) {
  const url = `${siteConfig.url}${service.path}`;
  const country = service.region === "us" ? "United States" : "United Kingdom";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    description: service.description,
    url,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: country },
    offers: service.lines.filter((l) => l.low !== null).map((l) => offer(l, service.region === "us" ? "USD" : "GBP", country)),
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

export function getContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/contact#webpage`,
    url: `${siteConfig.url}/contact`,
    name: "Contact Astonto",
    description: "Book an AI Spend Audit or start a workflow with Astonto.",
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}
