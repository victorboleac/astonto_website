import { StackShrinkerView, stackShrinkerInfo } from "@/views/StackShrinker";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("us", stackShrinkerInfo("us"));

export default function Page() {
  return <StackShrinkerView region="us" />;
}
