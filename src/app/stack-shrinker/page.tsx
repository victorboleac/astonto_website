import { StackShrinkerView, stackShrinkerInfo } from "@/views/StackShrinker";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("uk", stackShrinkerInfo("uk"));

export default function Page() {
  return <StackShrinkerView region="uk" />;
}
