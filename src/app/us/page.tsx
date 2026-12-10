import { HomeView, homeInfo } from "@/views/Home";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("us", homeInfo("us"));

export default function Page() {
  return <HomeView region="us" />;
}
