import { describe, it, expect } from "vitest";
import { regionFromPath, regionPath } from "../lib/region";

describe("UK and US versions", () => {
  it("puts the UK site at the root and the US site under /us", () => {
    expect(regionPath("uk", "/pricing")).toBe("/pricing");
    expect(regionPath("us", "/pricing")).toBe("/us/pricing");
    expect(regionPath("us", "/")).toBe("/us");
    expect(regionPath("uk", "/")).toBe("/");
  });

  it("never prefixes the shared legal and thank-you pages", () => {
    expect(regionPath("us", "/privacy")).toBe("/privacy");
    expect(regionPath("us", "/thanks")).toBe("/thanks");
  });

  it("reads the region from the address", () => {
    expect(regionFromPath("/us")).toBe("us");
    expect(regionFromPath("/us/contact")).toBe("us");
    expect(regionFromPath("/usage")).toBe("uk");
    expect(regionFromPath("/services")).toBe("uk");
  });
});
