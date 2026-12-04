import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqList } from "@/data/resources";
import { faqSchema, breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import FaqsClient from "./FaqsClient";

export const metadata: Metadata = buildMetadata({
  title: "FAQs: ERP, Websites, Software & Pricing | Vipani",
  description:
    "Straight answers about ERP implementation, website timelines, code ownership, automation, pricing and how Vipani runs projects.",
  path: "/resources/faqs",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[faqSchema(faqList), breadcrumbSchema([{ name: "Resources", path: "/resources" }, { name: "FAQs", path: "/resources/faqs" }])]} />
      <FaqsClient />
    </>
  );
}
