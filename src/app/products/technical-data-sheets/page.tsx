import { DocPage } from "../DocPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Technical Data Sheets", "Request Technical Data Sheets for Sarovar Hydrogel and SAP products by grade.", "/products/technical-data-sheets/");

export default function Page() {
  return <DocPage type="TDS" />;
}
