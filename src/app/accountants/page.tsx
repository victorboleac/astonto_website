import { accountants } from "@content/pages";
import { pageMeta } from "@lib/page-meta";
import { LandingPage } from "@/components/LandingPage";

export const metadata = pageMeta(accountants);

export default function Page() {
  return <LandingPage page={accountants} />;
}
