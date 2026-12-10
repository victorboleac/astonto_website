import { ImplementationStudioView, implementationStudioInfo } from "@/views/ImplementationStudio";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("uk", implementationStudioInfo("uk"));

export default function Page() {
  return <ImplementationStudioView region="uk" />;
}
