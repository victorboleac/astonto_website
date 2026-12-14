import { faqsFor, type LandingContent } from "@content/pages";
import { getFAQSchema, getAuditServiceSchema } from "@lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Hero, Offer, WhoItIsFor, Pains, Fixes, HowItWorks, WontDo, Faq, Book } from "@/components/Sections";

/** The one template behind all three pages. The homepage leads with the offer, a niche page with the reader's problem. */
export function LandingPage({ page }: { page: LandingContent }) {
  return (
    <>
      <JsonLd data={[getFAQSchema(faqsFor(page)), getAuditServiceSchema(page)]} />
      <Hero page={page} />
      {page.niche ? (
        <>
          <Pains page={page} />
          <Fixes page={page} />
          <Offer />
        </>
      ) : (
        <>
          <Offer />
          <WhoItIsFor />
        </>
      )}
      <HowItWorks page={page} />
      <WontDo page={page} />
      <Faq page={page} />
      <Book page={page} />
    </>
  );
}
