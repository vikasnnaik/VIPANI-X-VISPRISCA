import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata, metaDescription, firstSentence, breadcrumbSchema, faqSchema, serviceSchema, articleSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DashboardVideo from "@/components/videos/DashboardVideo";
import ServiceVisualShowcase from "@/components/services/ServiceVisualShowcase";
import { servicesData, ServiceDetail } from "@/data/services";
import { dashboardVideos } from "@/data/videos";
import { ArrowRight, Check, ArrowUpRight, HelpCircle, Layers, Cpu, DollarSign, BookOpen, Database, Layout, ShieldCheck, Zap } from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return servicesData.map((svc) => ({
    slug: svc.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found | Vipani" };
  }
  return buildMetadata({
    title: `${service.title} Services | Vipani`,
    description: metaDescription(firstSentence(service.heroDescription), service.tagline, service.heroDescription),
    path: `/services/${service.slug}`,
  });
}

// Function to provide bespoke visual identities and architectural diagrams per service
function getServiceTheme(slug: string) {
  switch (slug) {
    case "erp-solutions":
      return {
        color: "#4169F5",
        bgMesh: "radial-gradient(at 10% 20%, rgba(65, 105, 245, 0.05) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(57, 184, 167, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex items-center justify-center relative overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 280 140" fill="none">
              <line x1="140" y1="70" x2="50" y2="35" stroke="#4169F5" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="140" y1="70" x2="50" y2="105" stroke="#4169F5" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="140" y1="70" x2="230" y2="35" stroke="#4169F5" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="140" y1="70" x2="230" y2="105" stroke="#4169F5" strokeWidth="1.5" strokeDasharray="3 3" />
              <rect x="15" y="20" width="70" height="30" rx="4" fill="#FFFFFF" stroke="#4169F5" strokeWidth="1" />
              <text x="50" y="38" textAnchor="middle" className="text-[10px] font-mono fill-[#14233B] font-semibold">GL LEDGER</text>
              <rect x="15" y="90" width="70" height="30" rx="4" fill="#FFFFFF" stroke="#39B8A7" strokeWidth="1" />
              <text x="50" y="108" textAnchor="middle" className="text-[10px] font-mono fill-[#14233B] font-semibold">INVENTORY</text>
              <rect x="195" y="20" width="70" height="30" rx="4" fill="#FFFFFF" stroke="#6366F1" strokeWidth="1" />
              <text x="230" y="38" textAnchor="middle" className="text-[10px] font-mono fill-[#14233B] font-semibold">SALES ORDERS</text>
              <rect x="195" y="90" width="70" height="30" rx="4" fill="#FFFFFF" stroke="#F2B45F" strokeWidth="1" />
              <text x="230" y="108" textAnchor="middle" className="text-[10px] font-mono fill-[#14233B] font-semibold">PURCHASING</text>
              <circle cx="140" cy="70" r="22" fill="#4169F5" />
              <circle cx="140" cy="70" r="10" fill="#FFFFFF" />
              <text x="140" y="110" textAnchor="middle" className="text-[9px] font-mono fill-[#4169F5] font-semibold">CENTRAL ERP CORE</text>
            </svg>
          </div>
        ),
      };
    case "website-development":
      return {
        color: "#8B5CF6",
        bgMesh: "radial-gradient(at 10% 20%, rgba(139, 92, 246, 0.05) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(65, 105, 245, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <div className="flex space-x-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
              </div>
              <span className="text-[10px] font-mono text-muted bg-white px-2 py-0.5 rounded border border-border">
                vipani.visprisca.com
              </span>
            </div>
            <div className="grid grid-cols-12 gap-3 my-auto">
              <div className="col-span-5 h-16 bg-white rounded-lg p-2.5 border border-border flex flex-col justify-between shadow-subtle">
                <div className="w-12 h-2.5 bg-purple-500/30 rounded" />
                <div className="w-full h-2 bg-gray-100 rounded" />
                <div className="w-4/5 h-2 bg-gray-100 rounded" />
              </div>
              <div className="col-span-7 h-16 bg-purple-50/60 border border-purple-200/80 rounded-lg p-2.5 flex flex-col justify-between">
                <div className="w-20 h-2.5 bg-purple-600/40 rounded" />
                <div className="w-full h-2 bg-purple-100 rounded" />
                <div className="w-3/4 h-2 bg-purple-200/50 rounded" />
              </div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-muted">
              <span>Next.js App Router · Headless CMS</span>
              <span className="text-purple-700 font-medium">Core Web Vitals Optimized</span>
            </div>
          </div>
        ),
      };
    case "custom-software":
      return {
        color: "#6366F1",
        bgMesh: "radial-gradient(at 10% 20%, rgba(99, 102, 241, 0.05) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(57, 184, 167, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>API Gateway & Operations Portal</span>
              <span className="bg-white border border-border text-foreground px-2 py-0.5 rounded text-[9px] font-semibold">PostgreSQL Schema</span>
            </div>
            <div className="space-y-2 my-auto">
              <div className="p-2 bg-white rounded border border-border flex justify-between items-center text-[11px] shadow-subtle">
                <span className="font-semibold text-foreground">Relational Data Model</span>
                <span className="text-indigo-600 font-medium text-[10px]">Third Normal Form (3NF)</span>
              </div>
              <div className="p-2 bg-white rounded border border-border flex justify-between items-center text-[10px] text-muted">
                <span>Access Control Matrix</span>
                <span className="text-foreground font-medium">Role-Based (RBAC)</span>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>Microservices Architecture</span>
              <span>Fully Owned Codebase</span>
            </div>
          </div>
        ),
      };
    case "ecommerce-development":
      return {
        color: "#F18D83",
        bgMesh: "radial-gradient(at 10% 20%, rgba(241, 141, 131, 0.06) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(242, 180, 95, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>B2B Wholesale Catalog Matrix</span>
              <span className="bg-white border border-border text-coral px-2 py-0.5 rounded text-[9px] font-semibold">Tiered Pricing Engine</span>
            </div>
            <div className="space-y-2 my-auto">
              <div className="p-2 bg-white rounded border border-border flex justify-between items-center text-[11px] shadow-subtle">
                <span className="font-semibold text-foreground">SKU Item Variant Model</span>
                <span className="text-coral font-semibold">Multi-Currency Ready</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-muted px-1">
                <span>ERP Inventory Sync: Automated</span>
                <span className="text-foreground font-medium">Payment Gateway Bridge</span>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>Multi-Warehouse Routing</span>
              <span>Automated Invoice Generation</span>
            </div>
          </div>
        ),
      };
    case "ai-automation":
      return {
        color: "#39B8A7",
        bgMesh: "radial-gradient(at 10% 20%, rgba(57, 184, 167, 0.06) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(65, 105, 245, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between">
            <div className="flex justify-between pb-2 border-b border-border text-muted font-mono text-[10px]">
              <span>Document Extraction & Processing Pipeline</span>
              <span className="text-teal-700 font-semibold font-mono">Workflow Queue</span>
            </div>
            <div className="flex items-center justify-between my-auto">
              <div className="w-20 h-16 bg-white rounded-lg border border-border p-2 flex flex-col justify-center items-center shadow-subtle">
                <span className="text-[9px] font-mono text-muted uppercase">INGEST</span>
                <span className="text-xs font-mono font-bold text-foreground">Document</span>
              </div>
              <div className="w-8 h-0.5 bg-border relative">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 absolute -top-[2px] left-1/2 -translate-x-1/2" />
              </div>
              <div className="w-24 h-16 bg-white rounded-lg border border-teal-200 p-2 flex flex-col justify-center items-center shadow-subtle">
                <span className="text-[9px] font-mono text-teal-700 uppercase">EXTRACT</span>
                <span className="text-xs font-mono font-semibold text-foreground">Structured JSON</span>
              </div>
              <div className="w-8 h-0.5 bg-border relative">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 absolute -top-[2px] left-1/2 -translate-x-1/2" />
              </div>
              <div className="w-20 h-16 bg-white rounded-lg border border-border p-2 flex flex-col justify-center items-center shadow-subtle">
                <span className="text-[9px] font-mono text-muted uppercase">VERIFY</span>
                <span className="text-xs font-mono font-bold text-foreground">ERP Post</span>
              </div>
            </div>
            <div className="flex justify-between font-mono text-[10px] text-muted">
              <span>Human-in-the-Loop Review Gate</span>
              <span>Idempotent Webhooks</span>
            </div>
          </div>
        ),
      };
    case "cloud-devops":
      return {
        color: "#1E3A8A",
        bgMesh: "radial-gradient(at 10% 20%, rgba(30, 58, 138, 0.05) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(57, 184, 167, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>Infrastructure Topology Model</span>
              <span className="text-foreground font-semibold">Multi-Zone Architecture</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto text-[10px]">
              <div className="p-2.5 bg-white rounded-lg border border-border text-center shadow-subtle">
                <div className="w-2 h-2 rounded-full bg-blue-600 mx-auto mb-1" />
                <span className="font-semibold text-foreground">App Service A</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-border text-center shadow-subtle">
                <div className="w-2 h-2 rounded-full bg-blue-600 mx-auto mb-1" />
                <span className="font-semibold text-foreground">App Service B</span>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-border text-center shadow-subtle">
                <div className="w-2 h-2 rounded-full bg-muted mx-auto mb-1" />
                <span className="font-semibold text-foreground">Replica DB</span>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>Automated Backup Snapshots</span>
              <span>Zero-Downtime Rolling Deploys</span>
            </div>
          </div>
        ),
      };
    case "ui-ux-design":
      return {
        color: "#A99BFA",
        bgMesh: "radial-gradient(at 10% 20%, rgba(169, 155, 250, 0.06) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(65, 105, 245, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>Design System Tokens & Components</span>
              <span className="bg-white border border-border text-foreground px-2 py-0.5 rounded text-[9px] font-semibold">Figma to Code</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto text-[10px]">
              <div className="p-2 bg-white rounded-lg border border-border flex flex-col items-center justify-center space-y-1 shadow-subtle">
                <div className="w-6 h-6 rounded bg-lavender/30 border border-lavender/60 flex items-center justify-center text-[9px] font-bold text-foreground">Aa</div>
                <span className="text-[9px] text-muted">Type Scale</span>
              </div>
              <div className="p-2 bg-white rounded-lg border border-border flex flex-col items-center justify-center space-y-1 shadow-subtle">
                <div className="flex space-x-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#14233B]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4169F5]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#A99BFA]" />
                </div>
                <span className="text-[9px] text-muted">Color Palette</span>
              </div>
              <div className="p-2 bg-white rounded-lg border border-border flex flex-col items-center justify-center space-y-1 shadow-subtle">
                <div className="w-8 h-3 rounded bg-foreground text-[8px] text-white flex items-center justify-center">Button</div>
                <span className="text-[9px] text-muted">Components</span>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>WCAG 2.1 AA Compliance</span>
              <span>Interactive Storybook Specs</span>
            </div>
          </div>
        ),
      };
    case "meta-ads":
      return {
        color: "#1877F2",
        bgMesh: "radial-gradient(at 10% 20%, rgba(24, 119, 242, 0.06) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(225, 48, 108, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>Campaign Funnel · Facebook + Instagram</span>
              <span className="bg-white border border-border text-[#1877F2] px-2 py-0.5 rounded text-[9px] font-semibold">Pixel + CAPI</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto text-[10px]">
              {[
                { stage: "Prospecting", metric: "Reach · CTR", dot: "#1877F2" },
                { stage: "Retargeting", metric: "Leads · CPL", dot: "#E1306C" },
                { stage: "Conversion", metric: "Sales · ROAS", dot: "#10B981" },
              ].map((s) => (
                <div key={s.stage} className="p-2.5 bg-white rounded-lg border border-border text-center shadow-subtle">
                  <div className="w-2 h-2 rounded-full mx-auto mb-1" style={{ backgroundColor: s.dot }} />
                  <span className="font-semibold text-foreground block">{s.stage}</span>
                  <span className="text-[9px] text-muted">{s.metric}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>Creative A/B Testing</span>
              <span>Leads → CRM Sync</span>
            </div>
          </div>
        ),
      };
    case "affiliate-marketing":
      return {
        color: "#10B981",
        bgMesh: "radial-gradient(at 10% 20%, rgba(16, 185, 129, 0.06) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(217, 119, 6, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>Partner Attribution Flow</span>
              <span className="bg-white border border-border text-emerald-700 px-2 py-0.5 rounded text-[9px] font-semibold">Pay-per-Result</span>
            </div>
            <div className="flex items-center justify-between my-auto text-[10px]">
              {["Partner Link", "Tracked Click", "Validated Order", "Commission"].map((step, i) => (
                <React.Fragment key={step}>
                  <div className="px-2 py-2.5 bg-white rounded-lg border border-border text-center shadow-subtle font-semibold text-foreground">
                    {step}
                  </div>
                  {i < 3 && <span className="text-muted">→</span>}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>Fraud &amp; Return Checks</span>
              <span>Automated Payouts</span>
            </div>
          </div>
        ),
      };
    case "it-consulting":
    case "it-support":
      return {
        color: "#F2B45F",
        bgMesh: "radial-gradient(at 10% 20%, rgba(242, 180, 95, 0.06) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(65, 105, 245, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-border text-muted text-[10px]">
              <span>Infrastructure & Support Service Matrix</span>
              <span className="bg-white border border-border text-amber px-2 py-0.5 rounded text-[9px] font-semibold">Tiered SLA Protocol</span>
            </div>
            <div className="space-y-2 my-auto">
              <div className="p-2 bg-white rounded border border-border flex justify-between items-center text-[11px] shadow-subtle">
                <span className="font-semibold text-foreground">Priority 1 Escalation Pathway</span>
                <span className="text-amber font-semibold text-[10px]">Direct Engineering Lead</span>
              </div>
              <div className="p-2 bg-white rounded border border-border flex justify-between items-center text-[10px] text-muted">
                <span>Fleet & Device Health Monitoring</span>
                <span className="text-foreground font-medium">Patch Management Policy</span>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-muted">
              <span>Hardware & License Asset Ledger</span>
              <span>Single Point of Contact</span>
            </div>
          </div>
        ),
      };
    default:
      return {
        color: "#4169F5",
        bgMesh: "radial-gradient(at 10% 20%, rgba(65, 105, 245, 0.05) 0px, transparent 50%), radial-gradient(at 90% 80%, rgba(169, 155, 250, 0.04) 0px, transparent 50%)",
        illustration: (
          <div className="w-full h-48 bg-[#F7F8FA] rounded-xl p-4 border border-border flex items-center justify-center">
            <span className="text-xs font-mono font-semibold text-muted">System Architecture Schematic</span>
          </div>
        ),
      };
  }
}

export default async function DedicatedServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const theme = getServiceTheme(service.slug);
  const matchingVideo = dashboardVideos.find((v) => v.id === service.videoDemoId);

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <JsonLd
        data={[
          serviceSchema({
            name: service.title,
            serviceType: service.categoryTag,
            description: service.heroDescription,
            path: `/services/${service.slug}`,
            offers: service.capabilities.map((c) => c.title),
          }),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <Navbar />

      {/* Sticky Service In-Page Navigation: OVERVIEW · FEATURES · PLATFORM · PRICING · RESOURCES */}
      <nav
        aria-label="Service In-Page Sub-Navigation"
        className="sticky top-[62px] z-30 glass-nav border-y border-border/80 py-3"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: theme.color }} />
            <span className="text-muted hidden sm:inline">Service ·</span>
            <span className="font-semibold text-foreground truncate max-w-[180px] sm:max-w-none">
              {service.title}
            </span>
          </div>

          <div className="flex items-center space-x-5 sm:space-x-7 text-[12px] font-medium text-[#525560]">
            <a href="#overview" className="hover:text-foreground transition-colors hidden md:inline">
              Overview
            </a>
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#platform" className="hover:text-foreground transition-colors">
              Platform
            </a>
            <a href="#pricing" className="hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#resources" className="hover:text-foreground transition-colors">
              Resources
            </a>
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center text-[12px] px-4 py-1.5 rounded-full bg-[#101114] text-white hover:bg-[#2563EB] transition-colors font-medium"
            >
              Consultation
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pt-20 md:pt-24">
          
          {/* SECTION 1: OVERVIEW WITH BESPOKE HERO ILLUSTRATION */}
          <section id="overview" className="scroll-mt-36 space-y-16">
            <div
              className="rounded-[28px] p-8 sm:p-12 bg-white border border-border/80 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden"
              style={{ backgroundImage: theme.bgMesh }}
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center space-x-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                  <Link href="/services" className="hover:text-foreground">Services</Link>
                  <span>/</span>
                  <span className="font-semibold" style={{ color: theme.color }}>{service.categoryTag}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.07]">
                  {service.heroHeadline}
                </h1>

                <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
                  {service.heroDescription}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-5 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#101114] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors shadow-sm"
                  >
                    <span>Request consultation</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>

                  <a
                    href="#features"
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors"
                  >
                    <span>Explore deliverables</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </div>
              </div>

              {/* Right: Bespoke Hero Animated Illustration */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-border p-6 shadow-card space-y-5">
                <div className="text-xs font-mono uppercase tracking-wider text-muted pb-3 border-b border-border flex items-center justify-between">
                  <span>Architecture Model</span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded border border-border bg-[#F7F8FA] text-secondary">
                    SYSTEM SCHEMATIC
                  </span>
                </div>

                {theme.illustration}

                <div className="space-y-2 pt-2 border-t border-border/80">
                  <div className="text-[11px] font-mono text-muted uppercase">Supported Stack:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F7F8FA] border border-border text-foreground font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Context Narrative */}
            <div className="space-y-6 max-w-4xl">
              <div className="text-xs font-mono uppercase tracking-widest font-semibold" style={{ color: theme.color }}>
                Strategic Scope & Engagement Profile
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                {service.tagline}
              </h2>
              <div className="space-y-4 text-base text-secondary leading-relaxed">
                {service.overviewText.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 2: FEATURES (CAPABILITIES & DELIVERABLES) */}
          <section id="features" className="scroll-mt-36 space-y-14 pt-10 border-t border-border">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] mb-2" style={{ color: theme.color }}>
                Service Features &amp; Scope
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-foreground font-display">
                Core Capabilities &amp; Key Deliverables
              </h2>
              <p className="text-sm sm:text-base text-[#525560] mt-2 max-w-2xl">
                Every engagement includes concrete engineering outputs delivered with clean documentation and repository access.
              </p>
            </div>

            {/* Editorial Divided Rows instead of Repetitive Cards */}
            <div className="rounded-[28px] bg-white border border-border divide-y divide-border overflow-hidden">
              {service.capabilities.map((cap, idx) => (
                <div key={cap.title} className="p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-2">
                    <div className="text-xs font-mono font-semibold" style={{ color: theme.color }}>
                      0{idx + 1}
                    </div>
                    <h3 className="text-xl font-bold text-foreground font-display">{cap.title}</h3>
                    <p className="text-sm text-[#525560] leading-relaxed">{cap.description}</p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:pt-5">
                    {cap.deliverables.map((d) => (
                      <div key={d} className="rounded-xl bg-[#F7F7F5] border border-border-subtle px-4 py-3 text-xs font-medium text-foreground flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: theme.color }} />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Expected Operational Benefits (Clean Open Border-Topped Editorial Columns) */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xl font-bold text-foreground font-display">
                Expected Operational Benefits
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-border">
                {service.benefits.map((benefit, i) => (
                  <div key={benefit.title} className="space-y-2">
                    <div className="text-xs font-mono font-semibold" style={{ color: theme.color }}>0{i + 1}</div>
                    <h4 className="text-base font-bold text-foreground font-display">{benefit.title}</h4>
                    <p className="text-xs sm:text-sm text-[#525560] leading-relaxed">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 3: PLATFORM (BESPOKE DISCIPLINE ARCHITECTURE & WALKTHROUGH) */}
          <section id="platform" className="scroll-mt-36 space-y-12 pt-10 border-t border-border">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] mb-2" style={{ color: theme.color }}>
                  Discipline Architecture &amp; Walkthrough
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-foreground font-display">
                  System Walkthrough &amp; Architecture Overview
                </h2>
                <p className="text-sm sm:text-base text-[#525560] mt-2 max-w-2xl">
                  Inspect how Vipani structures interfaces, workflows, and data ownership for {service.title}.
                </p>
              </div>
              <span className="text-xs font-mono text-muted bg-white px-3.5 py-1.5 rounded-full border border-border shrink-0">
                Viewport Autoplay Muted
              </span>
            </div>

            {/* Service-Specific Visual Showcase */}
            <ServiceVisualShowcase slug={service.slug} />

            {matchingVideo && <DashboardVideo video={matchingVideo} />}

            {/* Integrated Operational Modules (if applicable) */}
            {service.modules && service.modules.length > 0 && (
              <div className="space-y-8 pt-8 border-t border-border">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                    Platform Components
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground font-display">
                    Integrated Functional Modules
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {service.modules.map((mod) => (
                    <div key={mod.name} className="p-6 bg-[#F7F8FA] rounded-xl border border-border space-y-3">
                      <h4 className="text-base font-bold text-foreground font-display">{mod.name}</h4>
                      <p className="text-xs text-secondary leading-relaxed">{mod.description}</p>
                      <div className="pt-2 border-t border-border/60 space-y-1">
                        {mod.features.map((feat) => (
                          <div key={feat} className="text-[11px] text-foreground/80 flex items-center space-x-2">
                            <Check className="w-3 h-3 shrink-0" style={{ color: theme.color }} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* SECTION 4: PRICING (MODELS, METHODOLOGY & TIMELINES) */}
          <section id="pricing" className="scroll-mt-36 space-y-16 pt-10 border-t border-border">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest font-semibold mb-2" style={{ color: theme.color }}>
                Transparent Pricing Guidance
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Pricing Structure & Scope Drivers
              </h2>
              <p className="text-sm text-secondary mt-1 max-w-2xl">
                We eliminate surprises with clear deliverable milestones, predictable technical roadmaps, and documented scope parameters.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl border border-border space-y-6 shadow-subtle">
              <div className="max-w-3xl space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider font-semibold" style={{ color: theme.color }}>
                  Primary Engagement Model: {service.pricingGuidance.model}
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  {service.pricingGuidance.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-border">
                <div className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                  Key Factors Influencing Scope & Investment:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.pricingGuidance.keyFactors.map((factor) => (
                    <div key={factor} className="text-xs text-foreground/80 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: theme.color }} />
                      <span>{factor}</span>
                    </div>
                  ))}
                </div>
              </div>

              {service.pricingGuidance.startingNote && (
                <div className="text-xs font-mono text-muted pt-2 border-t border-border/60">
                  Baseline: {service.pricingGuidance.startingNote}
                </div>
              )}
            </div>

            {/* Delivery Methodology */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-foreground font-display">
                Delivery Methodology & Timeline
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {service.deliveryProcess.map((proc) => (
                  <div key={proc.step} className="space-y-2 p-5 bg-white rounded-xl border border-border shadow-subtle">
                    <div className="text-xs font-mono font-semibold" style={{ color: theme.color }}>{proc.step} //</div>
                    <h4 className="text-sm font-bold text-foreground font-display">{proc.title}</h4>
                    <p className="text-xs text-secondary leading-relaxed">{proc.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 5: RESOURCES (USE CASES, FAQS & DOCUMENTATION) */}
          <section id="resources" className="scroll-mt-36 space-y-16 pt-10 border-t border-border">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest font-semibold mb-2" style={{ color: theme.color }}>
                Resources & Field Evidence
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Practical Use Cases & Frequently Asked Questions
              </h2>
            </div>

            {/* Concrete Scenarios */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-foreground font-display">
                Operational Scenarios & Measured Outcomes
              </h3>
              <div className="space-y-6">
                {service.useCases.map((uc, i) => (
                  <div key={i} className="p-7 bg-[#F7F8FA] rounded-2xl border border-border space-y-4">
                    <div className="text-xs font-mono font-semibold uppercase tracking-wider" style={{ color: theme.color }}>
                      {uc.industry}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                      <div>
                        <div className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] mb-1">
                          Operational Scenario
                        </div>
                        <p className="text-secondary leading-relaxed">{uc.scenario}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] mb-1">
                          Vipani Implementation
                        </div>
                        <p className="text-secondary leading-relaxed">{uc.solution}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] mb-1">
                          Measured Outcome
                        </div>
                        <p className="text-foreground leading-relaxed font-medium">{uc.outcome}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xl font-bold text-foreground font-display">
                Frequently Asked Questions about {service.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="p-6 bg-white rounded-xl border border-border space-y-2 shadow-subtle">
                    <h4 className="text-sm font-bold text-foreground flex items-start space-x-2">
                      <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.color }} />
                      <span>{faq.question}</span>
                    </h4>
                    <p className="text-xs text-secondary leading-relaxed pl-6">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Knowledge & Guides */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xl font-bold text-foreground font-display">
                Related Technical Resources & Playbooks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {service.relatedResources.map((res) => (
                  <Link
                    key={res.title}
                    href={res.href}
                    className="p-5 bg-white rounded-xl border border-border hover:border-foreground/30 transition-colors group flex flex-col justify-between shadow-subtle"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase mb-1 block font-semibold" style={{ color: theme.color }}>
                        {res.type}
                      </span>
                      <h4 className="text-xs font-bold text-foreground group-hover:text-vipani-blue transition-colors">
                        {res.title}
                      </h4>
                    </div>
                    <div className="pt-3 text-[11px] font-mono text-muted flex items-center justify-between">
                      <span>View Resource</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-foreground transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Conversion CTA */}
            <div className="p-10 sm:p-12 bg-[#0B1221] text-white rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-xl space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">
                  Ready to discuss your {service.title} project?
                </h2>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Connect directly with our senior engineering and architectural advisory team for a straightforward requirements discussion.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-full bg-white text-[#101114] text-sm font-medium hover:bg-[#2563EB] hover:text-white transition-colors shrink-0"
              >
                Start a conversation
              </Link>
            </div>
          </section>

        </div>
      </div>

      <Footer />
    </main>
  );
}
