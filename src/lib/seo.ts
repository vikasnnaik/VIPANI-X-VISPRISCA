import type { Metadata } from "next";

/** Single source of truth for site-wide SEO facts (also used by JSON-LD, sitemap, robots and llms.txt). */
export const SITE = {
  name: "Vipani",
  legalName: "Visprisca Private Limited",
  url: "https://vipani.visprisca.com",
  parentUrl: "https://visprisca.com",
  email: "contact@visprisca.com",
  logo: "https://vipani.visprisca.com/icon-512.png",
  ogImage: "https://vipani.visprisca.com/og-image.png",
  locality: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  tagline: "Business technology, ERP, custom software and growth marketing",
  description:
    "Vipani, a Visprisca company in Bengaluru, builds ERP, websites, custom software and automation, and runs Meta ads and affiliate programs for growing businesses.",
} as const;

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
}

/** Full per-page metadata: title, description, canonical URL, Open Graph and Twitter cards. */
export function buildMetadata({ title, description, path, type = "website", noIndex, publishedTime }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_US",
      type,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders (schema.org)                                       */
/* ------------------------------------------------------------------ */

const orgId = `${SITE.url}/#organization`;
const siteId = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: SITE.name,
        alternateName: ["Vipani by Visprisca", "Vipani Visprisca"],
        legalName: SITE.legalName,
        url: SITE.url,
        logo: { "@type": "ImageObject", url: SITE.logo, width: 512, height: 512 },
        image: SITE.ogImage,
        email: SITE.email,
        description: SITE.description,
        slogan: "Build smarter. Operate better. Grow faster.",
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.locality,
          addressRegion: SITE.region,
          addressCountry: SITE.country,
        },
        areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE.email,
            availableLanguage: ["English"],
          },
        ],
        parentOrganization: { "@type": "Organization", name: SITE.legalName, url: SITE.parentUrl },
        knowsAbout: [
          "ERP implementation",
          "Odoo",
          "ERPNext",
          "Website development",
          "Next.js",
          "Custom software development",
          "E-commerce development",
          "Business process automation",
          "AI automation",
          "Cloud infrastructure and DevOps",
          "UI/UX design",
          "IT consulting",
          "Meta Ads (Facebook and Instagram advertising)",
          "Affiliate marketing",
        ],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function serviceSchema(s: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(s.path)}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: absoluteUrl(s.path),
    provider: { "@id": orgId, "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
    ...(s.offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${s.name} capabilities`,
            itemListElement: s.offers.map((o) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: o },
            })),
          },
        }
      : {}),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; datePublished?: string; author?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: absoluteUrl(a.path),
    mainEntityOfPage: absoluteUrl(a.path),
    image: SITE.ogImage,
    ...(a.datePublished ? { datePublished: a.datePublished, dateModified: a.datePublished } : {}),
    author: { "@type": a.author ? "Person" : "Organization", name: a.author || SITE.name },
    publisher: { "@id": orgId, "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.logo } },
  };
}

/** Picks the first candidate that fits a search snippet (~160 chars); otherwise trims the first at a word boundary. */
export function metaDescription(...candidates: (string | undefined)[]): string {
  const list = candidates.filter((c): c is string => !!c && c.trim().length > 0).map((c) => c.trim());
  const fit = list.find((c) => c.length >= 70 && c.length <= 160);
  if (fit) return fit;
  const first = list[0] || SITE.description;
  if (first.length <= 160) return first;
  const cut = first.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** First sentence of a paragraph. */
export const firstSentence = (text: string) => (text.match(/^.*?[.!?](\s|$)/)?.[0] || text).trim();
