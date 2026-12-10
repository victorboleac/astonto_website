import { ImplementationStudioView, implementationStudioInfo } from "@/views/ImplementationStudio";
import { regionMeta } from "@lib/region";

export const metadata = regionMeta("us", implementationStudioInfo("us"));

export default function Page() {
  return <ImplementationStudioView region="us" />;
}
