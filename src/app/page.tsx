import type { Metadata } from "next";
import HomeLanding from "@/components/home/HomeLanding";
import JsonLd from "@/components/seo/JsonLd";
import { SITE, faqSchema } from "@/lib/seo";
import { homeFaqs } from "@/data/home";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: { absolute: "Vipani | ERP, Websites, Custom Software & Growth Marketing" },
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(homeFaqs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Vipani services",
            itemListElement: servicesData.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.title,
              url: `${SITE.url}/services/${s.slug}`,
            })),
          },
        ]}
      />
      <HomeLanding />
    </>
  );
}
