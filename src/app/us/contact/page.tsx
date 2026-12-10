import { ContactView, contactInfo } from "@/views/Contact";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("us", contactInfo("us"));

export default function Page() {
  return <ContactView region="us" />;
}
