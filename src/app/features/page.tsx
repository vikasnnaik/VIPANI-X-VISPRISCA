import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import FeaturesClient from "./FeaturesClient";

export const metadata: Metadata = buildMetadata({
  title: "Capabilities & Features | Vipani",
  description:
    "The capabilities built into every Vipani project: integrations, automation, reporting, security, role-based access and scalable cloud hosting.",
  path: "/features",
});

export default function Page() {
  return (
    <>
      <FeaturesClient />
    </>
  );
}
