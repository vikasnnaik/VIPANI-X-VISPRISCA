import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ResourcesClient from "./ResourcesClient";

export const metadata: Metadata = buildMetadata({
  title: "Resource Hub: Guides, Tools & Articles | Vipani",
  description:
    "Free guides, articles, tutorials, videos, calculators and documentation on ERP, websites, automation and growth marketing.",
  path: "/resources",
});

export default function Page() {
  return (
    <>
      <ResourcesClient />
    </>
  );
}
