import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import WebsiteCostClient from "./WebsiteCostClient";

export const metadata: Metadata = buildMetadata({
  title: "Website Cost Estimator (Free) | Vipani",
  description:
    "Estimate the cost of a new business website by pages, CMS, integrations and features — free, instant, no sign-up.",
  path: "/tools/website-cost-estimator",
});

export default function Page() {
  return (
    <>
      <WebsiteCostClient />
    </>
  );
}
