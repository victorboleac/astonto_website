import { siteConfig } from "@config/site";
import { pricing, formatPrice } from "@config/pricing";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon.svg`,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postcode,
      addressCountry: siteConfig.address.countryCode,
    },
    telephone: siteConfig.contact.telephone,
    foundingDate: siteConfig.incorporated,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Companies House company number",
      value: siteConfig.companyNumber,
    },
    sameAs: [siteConfig.social.linkedin, siteConfig.companiesHouseUrl].filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.telephone,
      contactType: "customer service",
      availableLanguage: ["English"],
    },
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
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function getAISearchVisibilityServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/#service`,
    name: "ASTONTO AI Search Visibility",
    serviceType: "AI Search Visibility Audit, Optimisation and Monitoring",
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    description: "ASTONTO AI Search Visibility measures and improves corporate recommendations across AI platforms using the PULSE Method.",
    url: `${siteConfig.url}/ai-search-visibility`,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "United Kingdom & European Union",
    },
  };
}

export function getWebPageSchema(name: string, description: string, path: string) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url: url,
    name: name,
    description: description,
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

export function getServiceSchema(
  serviceName: string,
  serviceDescription: string,
  path: string,
  priceAmount: number | null = null
) {
  const url = `${siteConfig.url}${path}`;
  const schema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}/#service`,
    name: serviceName,
    serviceType: "AI Search Visibility",
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    description: serviceDescription,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "United Kingdom & European Union",
    },
  };

  if (priceAmount !== null) {
    schema.offers = {
      "@type": "Offer",
      price: priceAmount.toString(),
      priceCurrency: pricing.currency,
      availability: "https://schema.org/InStock",
    };
  }

  return schema;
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

export function getArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  modifiedAt?: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
    author: {
      "@type": "Organization",
      name: article.author || siteConfig.name,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt || article.publishedAt,
  };
}

export function getContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/contact/#contactpage`,
    url: `${siteConfig.url}/contact`,
    name: "Contact ASTONTO",
    description: "Book an AI visibility check or submit a research inquiry to ASTONTO.",
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function getReportSchema(report: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  modifiedAt?: string;
  author: string;
  spatialCoverage: string;
  inLanguage: string;
}) {
  const fullUrl = report.url.startsWith("http") ? report.url : `${siteConfig.url}${report.url}`;
  return {
    "@context": "https://schema.org",
    "@type": "Report",
    "@id": `${fullUrl}/#report`,
    headline: report.title,
    description: report.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": fullUrl,
    },
    author: {
      "@type": "Organization",
      name: report.author || siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    datePublished: report.publishedAt,
    dateModified: report.modifiedAt || report.publishedAt,
    about: [
      { "@type": "Thing", name: "AI Search Visibility" },
      { "@type": "Thing", name: "Managed IT services" },
      { "@type": "Thing", name: "Greater Manchester" },
      { "@type": "Thing", name: "Artificial intelligence recommendation systems" },
    ],
    spatialCoverage: {
      "@type": "Place",
      name: report.spatialCoverage,
    },
    inLanguage: report.inLanguage,
  };
}

export function getDatasetSchema(dataset: {
  name: string;
  description: string;
  temporalCoverage: string;
  spatialCoverage: string;
  creator: string;
  variableMeasured: string[];
  measurementTechnique: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: dataset.name,
    description: dataset.description,
    creator: {
      "@type": "Organization",
      name: dataset.creator,
      url: siteConfig.url,
    },
    temporalCoverage: dataset.temporalCoverage,
    spatialCoverage: {
      "@type": "Place",
      name: dataset.spatialCoverage,
    },
    variableMeasured: dataset.variableMeasured,
    measurementTechnique: dataset.measurementTechnique,
  };
}

