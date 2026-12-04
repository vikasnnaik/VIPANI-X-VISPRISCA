import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ContactClient from "./ContactClient";

export const metadata: Metadata = buildMetadata({
  title: "Contact Vipani | Book a Free Consultation",
  description:
    "Talk to Vipani about ERP, websites, custom software, automation, Meta ads or affiliate marketing. Email contact@visprisca.com or book a free call.",
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <ContactClient />
    </>
  );
}
