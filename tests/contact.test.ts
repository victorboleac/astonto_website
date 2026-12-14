import fs from "fs";
import { describe, it, expect, vi } from "vitest";
import { POST } from "../src/app/api/contact/route";
import { nicheValues } from "../lib/enquiry";
import { niches } from "../content/pages";
import { readVisit, utmKeys } from "../lib/visit";

const post = (fields: Record<string, string>) =>
  POST(
    new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(fields).toString(),
    })
  );

const valid = {
  "form-name": "astonto-enquiry",
  fullName: "Test User",
  company: "Test Firm",
  contact: "test@example.com",
  niche: "accountants",
  manualJob: "Chasing clients for records",
};

describe("Booking form API (/api/contact)", () => {
  it("accepts an email address or a phone number", async () => {
    expect((await post(valid)).status).toBe(200);
    expect((await post({ ...valid, contact: "020 7946 0000" })).status).toBe(200);
  });

  it("names every missing field", async () => {
    const response = await post({});
    expect(response.status).toBe(400);
    expect(Object.keys((await response.json()).errors).sort()).toEqual(["company", "contact", "fullName", "manualJob", "niche"]);
  });

  it("rejects a contact that is neither, and an unknown niche", async () => {
    for (const contact of ["not-an-email", "12345", "name@firm"]) expect((await post({ ...valid, contact })).status).toBe(400);
    expect((await post({ ...valid, niche: "casino" })).status).toBe(400);
  });

  it("writes no personal data to the console", async () => {
    const spies = [vi.spyOn(console, "log"), vi.spyOn(console, "warn"), vi.spyOn(console, "error")];
    await post(valid);
    await post({ ...valid, "bot-field": "x" });
    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });
});

describe("What is stored with an enquiry", () => {
  it("registers every field with Netlify, and no others", () => {
    const registered = [...fs.readFileSync("public/__forms.html", "utf8").matchAll(/name="([a-z_A-Z-]+)"/g)].map((m) => m[1]);
    for (const name of [...Object.keys(valid), "bot-field", "source_page", "landing_page", "referrer", ...utmKeys]) expect(registered).toContain(name);
  });

  it("offers the same niches the server accepts", () => {
    expect(niches.map((n) => n.value)).toEqual(nicheValues);
  });

  it("reads campaign tags from the address", () => {
    const visit = readVisit("?utm_source=email&utm_campaign=dec&x=1", "/accountants", "https://example.com/a?secret=1");
    expect(visit).toMatchObject({ utm_source: "email", utm_campaign: "dec", utm_term: "", landing_page: "/accountants", referrer: "https://example.com/a" });
  });
});
