import { DocPage } from "../DocPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Safety Data Sheets", "Request Safety Data Sheets for Sarovar Hydrogel and SAP products by grade.", "/products/safety-data-sheets/");

export default function Page() {
  return <DocPage type="SDS" />;
}
