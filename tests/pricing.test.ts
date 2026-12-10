import { describe, it, expect } from "vitest";
import { ukPricing, usPricing, priceLabel } from "../config/pricing";

describe("Pricing", () => {
  it("keeps the audit, the entry point, at 500", () => {
    expect(priceLabel("uk", "spend-audit")).toBe("£500");
    expect(priceLabel("us", "spend-audit")).toBe("$500");
  });

  it("shows the Implementation Studio prices", () => {
    expect(priceLabel("uk", "studio-build")).toBe("£1,500–£4,000");
    expect(priceLabel("us", "studio-build")).toBe("$2,000–$5,000");
    expect(priceLabel("uk", "studio-run")).toBe("£300–£600");
    expect(priceLabel("us", "studio-run")).toBe("$400–$800");
  });

  it("shows an undecided price as on request instead of inventing one", () => {
    expect(priceLabel("uk", "stack-report")).toBe("On request");
  });

  it("never mixes currencies", () => {
    expect(ukPricing.every((p) => !p.label || (p.label.includes("£") && !p.label.includes("$")))).toBe(true);
    expect(usPricing.every((p) => !p.label || (p.label.includes("$") && !p.label.includes("£")))).toBe(true);
  });

  it("keeps the numbers behind each label in step with it", () => {
    for (const p of [...ukPricing, ...usPricing].filter((l) => l.label)) {
      const numbers = p.label!.match(/[\d,]+/g)!.map((n) => Number(n.replace(/,/g, "")));
      expect(numbers[0]).toBe(p.low);
      expect(numbers[numbers.length - 1]).toBe(p.high);
    }
  });
});
