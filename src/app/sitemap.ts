import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { solutionsData } from "@/data/solutions";
import { industriesData } from "@/data/industries";
import { blogPosts } from "@/data/resources";

import { SITE } from "@/lib/seo";

const BASE_URL = SITE.url;

const staticRoutes = [
  "",
  "/about",
  "/contact",
  "/customers",
  "/features",
  "/partners",
  "/platform",
  "/pricing",
  "/security",
  "/services",
  "/support",
  "/tools",
  "/tools/automation-roi-calculator",
  "/tools/erp-readiness-assessment",
  "/tools/website-cost-estimator",
  "/resources",
  "/resources/blog",
  "/resources/compare-crm",
  "/resources/crm-guide",
  "/resources/developers",
  "/resources/documentation",
  "/resources/ebooks",
  "/resources/faqs",
  "/resources/glossary",
  "/resources/newsletters",
  "/resources/podcasts",
  "/resources/release-notes",
  "/resources/sdr-course",
  "/resources/short-videos",
  "/resources/training",
  "/resources/tutorials",
  "/resources/use-cases",
  "/resources/videos",
  "/resources/webinars",
  "/privacy",
  "/terms",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  });

  return [
    ...staticRoutes.map((p) => entry(p, p === "" ? 1 : 0.7)),
    ...servicesData.map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...solutionsData.map((s) => entry(`/solutions/${s.slug}`, 0.8)),
    ...industriesData.map((i) => entry(`/industries/${i.slug}`, 0.7)),
    ...blogPosts.map((b) => entry(`/resources/blog/${b.slug}`, 0.6)),
  ];
}
