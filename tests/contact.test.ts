import { describe, it, expect, vi } from "vitest";
import { POST } from "../src/app/api/contact/route";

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
  service: "AI Spend Audit",
  fullName: "Test User",
  company: "Acme Accountants",
  staffSize: "15–50",
  manualWork: "We re-type every lead from email into the CRM.",
  workEmail: "test@example.com",
  telephone: "+44 20 7946 0000",
  consent: "on",
};

describe("Audit form API route (/api/contact)", () => {
  it("accepts a complete request", async () => {
    const response = await post(valid);
    expect(response.status).toBe(200);
    expect((await response.json()).success).toBe(true);
  });

  it("rejects missing fields and says which", async () => {
    const response = await post({ fullName: "Test User", company: "Acme Accountants" });
    expect(response.status).toBe(400);
    const json = await response.json();
    expect(Object.keys(json.errors)).toEqual(expect.arrayContaining(["service", "staffSize", "manualWork", "workEmail", "consent"]));
  });

  it("rejects a badly formed email", async () => {
    const response = await post({ ...valid, workEmail: "not-an-email" });
    expect(response.status).toBe(400);
    expect((await response.json()).errors.workEmail).toBeTruthy();
  });

  it("silently drops honeypot submissions", async () => {
    const response = await post({ ...valid, "bot-field": "I am a bot" });
    expect(response.status).toBe(200);
  });

  it("writes no personal data to the console", async () => {
    const spies = [vi.spyOn(console, "log"), vi.spyOn(console, "warn"), vi.spyOn(console, "error")];
    await post(valid);
    await post({ ...valid, "bot-field": "x" });
    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });
});
