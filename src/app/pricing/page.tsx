import { PricingView, pricingInfo } from "@/views/Pricing";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("uk", pricingInfo("uk"));

export default function Page() {
  return <PricingView region="uk" />;
}
