import { PricingView, pricingInfo } from "@/views/Pricing";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("us", pricingInfo("us"));

export default function Page() {
  return <PricingView region="us" />;
}
