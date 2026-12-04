import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ErpReadinessClient from "./ErpReadinessClient";

export const metadata: Metadata = buildMetadata({
  title: "ERP Readiness Assessment (Free) | Vipani",
  description:
    "Answer a few questions to score your data and process readiness before an ERP rollout, with practical next steps.",
  path: "/tools/erp-readiness-assessment",
});

export default function Page() {
  return (
    <>
      <ErpReadinessClient />
    </>
  );
}
