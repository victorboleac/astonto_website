import { faqsFor, type LandingContent } from "@content/pages";
import { getFAQSchema, getAuditServiceSchema } from "@lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Hero, Offer, WhoItIsFor, Pains, Fixes, HowItWorks, WontDo, Faq, Book } from "@/components/Sections";

/** The one template behind all three pages. The homepage leads with the offer. A niche page leads with the reader's problem, then the plan, then the price. */
export function LandingPage({ page }: { page: LandingContent }) {
  return (
    <>
      <JsonLd data={[getFAQSchema(faqsFor(page)), getAuditServiceSchema(page)]} />
      <Hero page={page} />
      {page.niche ? (
        <>
          <Pains page={page} />
          <Fixes page={page} />
          <HowItWorks page={page} />
          <Offer />
        </>
      ) : (
        <>
          <Offer />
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
