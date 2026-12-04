import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import RoiCalculatorClient from "./RoiCalculatorClient";

export const metadata: Metadata = buildMetadata({
  title: "Automation ROI Calculator (Free) | Vipani",
  description:
    "Estimate the hours and payroll cost your team could save each year by automating manual data entry and approvals.",
  path: "/tools/automation-roi-calculator",
});

export default function Page() {
  return (
    <>
      <RoiCalculatorClient />
    </>
  );
}
