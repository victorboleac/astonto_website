import type { Metadata } from "next";
import { siteConfig } from "@config/site";

export const metadata: Metadata = {
  title: { absolute: "We have your request | Astonto" },
  description: "What happens next after you ask for a 15-minute call.",
  alternates: { canonical: "/thanks" },
  robots: { index: false, follow: true },
};

export default function ThanksPage() {
  return (
    <div className="page section">
      <h1 className="h1">We have your request</h1>
      <p className="lead mt-5 max-w-[56ch]">We will reply with times for the call. It is not booked until we have agreed one with you.</p>
      <ul className="mt-8 space-y-2 text-[18px]">
        <li>The call takes 15 minutes. There is no pitch deck.</li>
        <li>There is no obligation.</li>
        <li>Your slot is held only once Victor confirms it.</li>
      </ul>
      <p className="mt-8">Have one manual job in mind that you would like fixed. That is the best use of the 15 minutes.</p>
      <p className="mt-4">
        Need to add something? Email <a href={`mailto:${siteConfig.contact.email}`} className="link">{siteConfig.contact.email}</a> or call{" "}
        <a href={`tel:${siteConfig.contact.telephoneClean}`} className="link">{siteConfig.contact.telephone}</a>.
      </p>
    </div>
  );
}
