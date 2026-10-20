import { DocPage } from "../DocPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Certificates of Analysis", "Request Certificates of Analysis for Sarovar Hydrogel and SAP products by grade.", "/products/certificates-of-analysis/");

export default function Page() {
  return <DocPage type="COA" />;
}
