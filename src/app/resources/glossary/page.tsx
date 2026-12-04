import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { glossaryTerms } from "@/data/resources";
import JsonLd from "@/components/seo/JsonLd";
import { SITE } from "@/lib/seo";
import GlossaryClient from "./GlossaryClient";

export const metadata: Metadata = buildMetadata({
  title: "Business Technology Glossary | Vipani",
  description:
    "Plain-English definitions of ERP, CRM, API, webhook, cloud, automation and other business technology terms.",
  path: "/resources/glossary",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          name: "Vipani Business Technology Glossary",
          url: `${SITE.url}/resources/glossary`,
          hasDefinedTerm: glossaryTerms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.definition })),
        }}
      />
      <GlossaryClient />
    </>
  );
}
