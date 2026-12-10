import { ContactView, contactInfo } from "@/views/Contact";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("uk", contactInfo("uk"));

export default function Page() {
  return <ContactView region="uk" />;
}
