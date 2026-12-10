import { HomeView, homeInfo } from "@/views/Home";
import { FounderOfferView, founderOfferInfo } from "@/views/FounderOffer";
import { FOUNDER_OFFER } from "@config/offer";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("uk", FOUNDER_OFFER ? founderOfferInfo() : homeInfo("uk"));

export default function Page() {
  return FOUNDER_OFFER ? <FounderOfferView /> : <HomeView region="uk" />;
}
