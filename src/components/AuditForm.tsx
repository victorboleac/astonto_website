"use client";

import React, { useState } from "react";
import { RLink as Link } from "@/components/RLink";
import { useRouter } from "next/navigation";
import { staffSizes, serviceChoices } from "@content/site";
import { FOUNDER_OFFER } from "@config/offer";
import { siteConfig } from "@config/site";

const FORM_NAME = "astonto-enquiry";

type Errors = Record<string, string>;

/** The audit request form. Format is checked here; the server checks everything again. */
export function AuditForm({ source, submitLabel = "Send" }: { source: "uk" | "us"; submitLabel?: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailed("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    data.forEach((value, key) => body.append(key, value.toString()));

    setSending(true);
    try {
      const headers = { "Content-Type": "application/x-www-form-urlencoded" };
      const check = await fetch("/api/contact", { method: "POST", headers, body: body.toString() });
      const result = await check.json().catch(() => ({}));
      if (!check.ok) {
        setErrors(result.errors || {});
        setFailed(result.error || "The form could not be sent.");
        const first = Object.keys(result.errors || {})[0];
        if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
        return;
      }
      setErrors({});

      // Netlify Forms stores the enquiry. On a local preview there is no Netlify, so the check above is enough.
      const stored = await fetch("/__forms.html", { method: "POST", headers, body: body.toString() }).catch(() => null);
      if (process.env.NODE_ENV === "production" && !stored?.ok) {
        setFailed(`The form could not be sent. Please email ${siteConfig.contact.email} or call ${siteConfig.contact.telephone}.`);
        return;
      }
      router.push("/thanks");
    } catch {
      setFailed(`The form could not be sent. Please email ${siteConfig.contact.email} or call ${siteConfig.contact.telephone}.`);
    } finally {
      setSending(false);
    }
  }

  const describe = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});
  const error = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-cut">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form name={FORM_NAME} method="POST" action="/__forms.html" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className="space-y-6">
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="source" value={source} />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="label">Name</label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" required className="field" {...describe("fullName")} />
          {error("fullName")}
        </div>
        <div>
          <label htmlFor="company" className="label">Firm</label>
          <input id="company" name="company" type="text" autoComplete="organization" required className="field" {...describe("company")} />
          {error("company")}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="label">What are you interested in?</label>
          <select id="service" name="service" required defaultValue={FOUNDER_OFFER ? serviceChoices[0] : ""} className="field" {...describe("service")}>
            <option value="" disabled>Choose one</option>
            {serviceChoices.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {error("service")}
        </div>
        <div>
          <label htmlFor="staffSize" className="label">Staff</label>
          <select id="staffSize" name="staffSize" required defaultValue="" className="field" {...describe("staffSize")}>
            <option value="" disabled>Choose one</option>
            {staffSizes.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
          {error("staffSize")}
        </div>
      </div>

      <div>
        <label htmlFor="manualWork" className="label">What do you want to fix?</label>
        <textarea id="manualWork" name="manualWork" rows={4} required placeholder="Too many tools, or a job your team does by hand every week" className="field" {...describe("manualWork")} />
        {error("manualWork")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="workEmail" className="label">Email</label>
          <input id="workEmail" name="workEmail" type="email" autoComplete="email" required className="field" {...describe("workEmail")} />
          {error("workEmail")}
        </div>
        <div>
          <label htmlFor="telephone" className="label">Phone <span className="font-normal text-slate">(optional)</span></label>
          <input id="telephone" name="telephone" type="tel" autoComplete="tel" className="field" {...describe("telephone")} />
          {error("telephone")}
        </div>
      </div>

      <div>
        <label className="flex items-start gap-3 text-[15px] text-ink">
          <input name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 rounded border-line-strong accent-[#2E5BFF]" {...describe("consent")} />
          <span>
            Astonto may use these details to reply to me. See the{" "}
            <Link href="/privacy" className="underline underline-offset-4">privacy notice</Link>.
          </span>
        </label>
        {error("consent")}
      </div>

      {failed ? (
        <p role="alert" className="rounded-xl border border-cut/30 bg-cut-soft p-4 text-[15px] text-cut">
          {failed}
        </p>
      ) : null}

      <button type="submit" disabled={sending} className="btn-blue w-full disabled:opacity-60 sm:w-auto">
        {sending ? "Sending" : submitLabel}
      </button>
      <p className="text-sm text-slate">No payment is taken on this page.</p>
    </form>
  );
}
