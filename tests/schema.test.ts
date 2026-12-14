import { describe, it, expect } from "vitest";
import { getOrganizationSchema, getWebSiteSchema, getAuditServiceSchema, getFAQSchema } from "../lib/schema";
import { faqsFor, landingPages } from "../content/pages";

describe("JSON-LD structured data", () => {
  it("describes the company with its registered details", () => {
    const schema = getOrganizationSchema();
    expect(schema.name).toBe("Astonto Ltd");
    expect(schema.address.postalCode).toBe("EC2A 4NA");
    expect(schema.telephone).toBe("+44 7845 580266");
    expect(schema.identifier.value).toBe("17320644");
  });

  it("prices the audit at the founder price, until the deadline", () => {
    const { offers } = getAuditServiceSchema(landingPages[1]);
    expect(offers).toMatchObject({ price: 500, priceCurrency: "GBP", priceValidUntil: "2026-12-31" });
  });

  it("asks the same nine questions on every page", () => {
    for (const page of landingPages) expect(getFAQSchema(faqsFor(page)).mainEntity).toHaveLength(9);
  });
});

describe("Copy", () => {
  const all = JSON.stringify([landingPages, landingPages.map(faqsFor), getOrganizationSchema(), getWebSiteSchema()]);

  it("never uses internal names, other brands or the old research product", () => {
    expect(all).not.toMatch(/stack shrinker|ai spend audit|testimonial|clients include|guaranteed|groportune|softgenix|pulse|visibility/i);
  });

  it("shows only the three prices in the offer", () => {
    for (const price of all.match(/[£$]\s?[\d,]*\d/g) || []) expect(["£500", "£1,000", "£1,500"]).toContain(price);
  });
});

describe("Scroll story", () => {
  it("has one drawing for every step of the first example", () => {
    for (const page of landingPages) expect(page.fixes.items[0].scenes).toHaveLength(page.fixes.items[0].steps.length);
  });
});
