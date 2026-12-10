import { HomeView, homeInfo } from "@/views/Home";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("uk", homeInfo("uk"));

export default function Page() {
  return <HomeView region="uk" />;
}
