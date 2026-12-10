import { describe, it, expect } from "vitest";
import {
  getOrganizationSchema,
  getWebSiteSchema,
  getBreadcrumbSchema,
  getServiceSchema,
  getFAQSchema,
  getContactPageSchema,
} from "../lib/schema";
import { ukPricing, usPricing } from "../config/pricing";
import { homeFaqs } from "../content/site";

describe("JSON-LD structured data", () => {
  it("describes the company as an Organization and LocalBusiness", () => {
    const schema = getOrganizationSchema();
    expect(schema["@type"]).toEqual(["Organization", "LocalBusiness"]);
    expect(schema.name).toBe("Astonto Ltd");
    expect(schema.address.streetAddress).toBe("66 Paul Street");
    expect(schema.address.postalCode).toBe("EC2A 4NA");
    expect(schema.telephone).toBe("+44 7845 580266");
    expect(schema.identifier.value).toBe("17320644");
  });

  it("does not mention the other brands or the retired research offer", () => {
    const all = JSON.stringify([getOrganizationSchema(), getWebSiteSchema(), getContactPageSchema()]);
    expect(all).not.toMatch(/groportune|softgenix|pulse|visibility/i);
  });

  it("prices a Service in its region's currency and leaves out undecided prices", () => {
    const uk = getServiceSchema({ name: "Astonto", description: "d", path: "/pricing", lines: ukPricing, region: "uk" });
    expect(uk.offers).toHaveLength(3);
    expect(uk.offers.every((o) => o.priceCurrency === "GBP")).toBe(true);
    expect((uk.offers[0] as Record<string, unknown>).price).toBe(500);

    const us = getServiceSchema({ name: "Astonto", description: "d", path: "/us/pricing", lines: usPricing, region: "us" });
    expect(us.offers.every((o) => o.priceCurrency === "USD")).toBe(true);
    expect((us.offers[1] as Record<string, unknown>).lowPrice).toBe(2000);
  });

  it("builds breadcrumbs with absolute URLs", () => {
    const schema = getBreadcrumbSchema([{ name: "Home", item: "/" }, { name: "Pricing", item: "/pricing" }]);
    expect(schema.itemListElement[1].item).toMatch(/^https?:\/\/.+\/pricing$/);
  });

  it("builds the FAQ from the five homepage questions", () => {
    const schema = getFAQSchema(homeFaqs);
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity).toHaveLength(5);
  });
});
