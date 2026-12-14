import { faqsFor, type LandingContent } from "@content/pages";
import { getFAQSchema, getAuditServiceSchema } from "@lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Hero, Offer, WhoItIsFor, WhatWeDo, Pains, Fixes, AuditChecks, HowItWorks, WontDo, Faq, Book } from "@/components/Sections";

/** The one template behind all three pages. The homepage explains what Astonto does, then the offer. A niche page leads with the reader's problem, then the plan, then the price. */
export function LandingPage({ page }: { page: LandingContent }) {
  return (
    <>
      <JsonLd data={[getFAQSchema(faqsFor(page)), getAuditServiceSchema(page)]} />
      <Reveal />
      <Hero page={page} />
      {page.niche ? (
        <>
          <Pains page={page} />
          <Fixes page={page} />
          <AuditChecks page={page} />
          <HowItWorks page={page} />
          <Offer page={page} />
        </>
      ) : (
        <>
          <WhatWeDo page={page} />
          <Fixes page={page} />
          <Offer page={page} />
          <WhoItIsFor />
          <HowItWorks page={page} />
        </>
      )}
      <WontDo page={page} />
      <Faq page={page} />
      <Book page={page} />
    </>
  );
}
