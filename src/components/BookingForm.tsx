"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CTA } from "@config/offer";
import { siteConfig } from "@config/site";
import { niches, type NicheKey } from "@content/pages";
import { rememberVisit } from "@lib/visit";

const FORM_NAME = "astonto-enquiry";
const FAILED = `Your request could not be sent. Please email ${siteConfig.contact.email} or call ${siteConfig.contact.telephone}.`;

/** Asks only for what is needed to book the call. Checked by the server, then stored by Netlify Forms. */
export function BookingForm({ page, niche, example }: { page: string; niche: NicheKey | null; example: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFailed("");
    setErrors({});
    setSending(true);

    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.set(key, value.toString()));
    Object.entries(rememberVisit()).forEach(([key, value]) => body.set(key, value));

    try {
      const headers = { "Content-Type": "application/x-www-form-urlencoded" };
      const check = await fetch("/api/contact", { method: "POST", headers, body: body.toString() });
      if (!check.ok) {
        const result = await check.json().catch(() => ({}));
        const found: Record<string, string> = result.errors || {};
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
        else setFailed(FAILED);
        return;
      }
      const stored = await fetch("/__forms.html", { method: "POST", headers, body: body.toString() });
      if (!stored.ok) {
        setFailed(FAILED);
        return;
      }
      router.push("/thanks");
    } catch {
      setFailed(FAILED);
    } finally {
      setSending(false);
    }
  }

  const invalid = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});
  const error = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-[16px] font-medium text-cut">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form name={FORM_NAME} method="POST" action="/__forms.html" onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-label={CTA}>
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="source_page" value={page} />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="label">Name</label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" required maxLength={120} className="field" {...invalid("fullName")} />
          {error("fullName")}
        </div>
        <div>
          <label htmlFor="company" className="label">Firm</label>
          <input id="company" name="company" type="text" autoComplete="organization" required maxLength={160} className="field" {...invalid("company")} />
          {error("company")}
        </div>
        <div>
          <label htmlFor="contact" className="label">Email or phone</label>
          <input id="contact" name="contact" type="text" autoComplete="email" autoCapitalize="none" required maxLength={200} className="field" {...invalid("contact")} />
          {error("contact")}
        </div>
        <div>
          <label htmlFor="niche" className="label">Type of firm</label>
          <select id="niche" name="niche" required defaultValue={niche ?? ""} className="field" {...invalid("niche")}>
            <option value="" disabled>Choose one</option>
            {niches.map((n) => (
              <option key={n.value} value={n.value}>{n.label}</option>
            ))}
          </select>
          {error("niche")}
        </div>
      </div>

      <div>
        <label htmlFor="manualJob" className="label">Which manual job hurts most?</label>
        <p id="manualJob-hint" className="mt-1 text-[16px] text-slate">{example}</p>
        <input
          id="manualJob"
          name="manualJob"
          type="text"
          required
          maxLength={300}
          className="field"
          aria-invalid={errors.manualJob ? true : undefined}
          aria-describedby={errors.manualJob ? "manualJob-hint manualJob-error" : "manualJob-hint"}
        />
        {error("manualJob")}
      </div>

      {failed ? (
        <p role="alert" className="rounded-md border border-cut bg-cut-soft p-4 text-[16px] text-cut">{failed}</p>
      ) : null}

      <button type="submit" disabled={sending} className="btn w-full disabled:opacity-70 sm:w-auto sm:self-start">
        {sending ? "Sending" : CTA}
      </button>
      <p className="max-w-[60ch] text-[15px] text-slate">
        We use these details, and the link that brought you here, only to reply to you. See the{" "}
        <Link href="/privacy" className="link">privacy notice</Link>. No payment is taken on this site.
      </p>
    </form>
  );
}
