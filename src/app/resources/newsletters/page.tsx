import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import NewslettersClient from "./NewslettersClient";

export const metadata: Metadata = buildMetadata({
  title: "Newsletter: Business Technology Briefings | Vipani",
  description:
    "A practical monthly briefing on ERP, automation, websites and growth marketing for business owners and operators.",
  path: "/resources/newsletters",
});

export default function Page() {
  return (
    <>
      <NewslettersClient />
    </>
  );
}
