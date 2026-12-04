import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowLeft, Check, X, HelpCircle, ArrowRight, ShieldCheck, Scale, Database, Layers } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "CRM Architecture Comparison | Vipani",
  description:
    "An objective architectural evaluation of CRM systems for growing companies: Cloud SaaS vs. Open-Source vs. Custom Engineered CRM.",
  path: "/resources/compare-crm",
});

interface CRMModel {
  name: string;
  category: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  licensingModel: string;
  dataOwnership: string;
  customizationLimit: string;
  erpIntegration: string;
  typicalTCO: string;
}

const crmModels: CRMModel[] = [
  {
    name: "Enterprise Cloud SaaS",
    category: "e.g., Salesforce, HubSpot Enterprise",
    bestFor: "Large sales teams needing out-of-the-box integrations, standardized pipeline reporting, and established marketing hubs.",
    pros: [
      "Zero infrastructure to maintain or patch",
      "Immense third-party app ecosystem",
      "Immediate onboarding and turnkey features",
    ],
    cons: [
      "Aggressive per-seat recurring subscription cost ($150-$300/user/mo)",
      "Strict API rate limits and add-on storage charges",
      "Data resides on third-party multi-tenant cloud",
      "Custom business logic requires expensive proprietary specialists (e.g. Apex)",
    ],
    licensingModel: "Per-seat annual recurring subscription",
    dataOwnership: "Hosted on vendor servers; exportable via API/CSV",
    customizationLimit: "Constrained by vendor schema and extension limits",
    erpIntegration: "Requires costly middleware (Zapier/MuleSoft) or pre-built connectors",
    typicalTCO: "High ongoing OPEX that escalates as head count increases",
  },
  {
    name: "Extensible Open-Source Framework",
    category: "e.g., ERPNext CRM, SuiteCRM, Odoo Community",
    bestFor: "Operations-heavy businesses that want CRM unified natively with inventory, accounting, and production without per-user licensing penalties.",
    pros: [
      "Zero per-seat licensing fees; scale to hundreds of staff freely",
      "Complete data sovereignty (self-hosted or private cloud)",
      "Native zero-latency link to manufacturing and warehouse ledgers",
      "Fully open source code base inspectable and modifiable",
    ],
    cons: [
      "Requires internal or partner technical ownership for upgrades and backups",
      "UI/UX requires deliberate configuration and UX pruning for non-technical sales staff",
      "Fewer off-the-shelf niche consumer marketing connectors",
    ],
    licensingModel: "Open-source core / zero license fee (infrastructure & implementation only)",
    dataOwnership: "100% owned on your dedicated server or private cloud",
    customizationLimit: "Unlimited; complete control over Python/Postgres/MariaDB schemas",
    erpIntegration: "Native; CRM transactions share the same database as the general ledger",
    typicalTCO: "Moderate initial setup; predictable, near-flat ongoing OPEX",
  },
  {
    name: "Custom Tailored Headless CRM",
    category: "Vipani Bespoke Engine (Next.js + Postgres + Edge APIs)",
    bestFor: "Companies with highly unique workflows, specialized regulatory requirements, or customer portals where off-the-shelf tools fail.",
    pros: [
      "Designed exactly around your proprietary business process",
      "Blazing fast performance with zero interface clutter",
      "Embed customer self-service portals directly on the same database",
      "Perpetual software asset that adds balance sheet valuation",
    ],
    cons: [
      "Requires comprehensive scoping and upfront design phase",
      "Longer initial time to production than off-the-shelf signups",
      "Requires dedicated engineering partner for long-term enhancements",
    ],
    licensingModel: "Zero per-seat licensing; proprietary bespoke intellectual property",
    dataOwnership: "100% proprietary code and isolated dedicated database",
    customizationLimit: "Total freedom; architected directly to your specs",
    erpIntegration: "Engineered via real-time webhooks or direct database RPCs",
    typicalTCO: "Higher initial CAPEX; minimal recurring software subscription",
  },
  {
    name: "Lightweight Pipeline Tools",
    category: "e.g., Pipedrive, Zoho CRM, Capsule",
    bestFor: "Early-stage sales teams that need simple visual deal tracking without complex ERP integration or deep billing logic.",
    pros: [
      "Low initial learning curve for field reps",
      "Affordable entry-level pricing ($15-$45/user/mo)",
      "Intuitive drag-and-drop Kanban interface",
    ],
    cons: [
      "Silos sales data away from operational and fulfillment systems",
      "Limited capabilities once order fulfillment and custom billing begin",
      "Requires manual re-keying into accounting software unless connected via fragile third-party tools",
    ],
    licensingModel: "Per-seat monthly/annual fee",
    dataOwnership: "Vendor hosted",
    customizationLimit: "Low to moderate field-level adjustments",
    erpIntegration: "Basic sync via third-party integration tools",
    typicalTCO: "Low initially, but costs mount with additional users and required third-party integration add-ons",
  },
];

export default function CompareCRMPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Link
            href="/resources"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-muted hover:text-accent mb-6 group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Resources
          </Link>

          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              Architecture & Evaluation Guide
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-6">
              Evaluating CRM Architectures: SaaS vs. Open-Source vs. Custom
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              Choosing a CRM is not just picking a brand name—it is deciding where your customer data lives, how much your monthly subscription expands as your team grows, and whether your sales pipeline can talk directly to inventory and accounting.
            </p>
          </div>
        </section>

        {/* Executive Decision Matrix */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="border border-border rounded-xl bg-card overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-border bg-[#F7F8FA] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-foreground font-display">
                  Architectural Evaluation Matrix
                </h2>
                <p className="text-xs text-muted font-mono mt-0.5">
                  Comparison across operational pillars, total cost of ownership, and data governance
                </p>
              </div>
              <span className="inline-flex items-center text-xs font-mono text-secondary bg-white px-3 py-1.5 rounded border border-border">
                <Scale className="w-3.5 h-3.5 mr-1.5 text-accent" /> Objective Comparison
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-white text-xs font-mono uppercase text-muted">
                    <th className="py-4 px-6 font-semibold w-1/5">Criterion</th>
                    <th className="py-4 px-6 font-semibold w-1/5">Enterprise SaaS</th>
                    <th className="py-4 px-6 font-semibold w-1/5">Open-Source Core</th>
                    <th className="py-4 px-6 font-semibold w-1/5">Custom Engine</th>
                    <th className="py-4 px-6 font-semibold w-1/5">Lightweight Pipeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-sans">
                  <tr>
                    <td className="py-4 px-6 font-semibold text-foreground text-xs font-mono uppercase">
                      Licensing Cost
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      $150 - $300 / user / mo
                    </td>
                    <td className="py-4 px-6 text-accent font-medium text-xs">
                      $0 per seat (open source)
                    </td>
                    <td className="py-4 px-6 text-accent font-medium text-xs">
                      $0 per seat (owned IP)
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      $15 - $45 / user / mo
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 px-6 font-semibold text-foreground text-xs font-mono uppercase">
                      Data Ownership
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Vendor multi-tenant cloud
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      100% Sovereign (Private DB)
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      100% Sovereign (Isolated DB)
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Vendor multi-tenant cloud
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 px-6 font-semibold text-foreground text-xs font-mono uppercase">
                      ERP & Ledger Sync
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Fragile webhook/Zapier sync
                    </td>
                    <td className="py-4 px-6 text-accent font-medium text-xs">
                      Native single-database sync
                    </td>
                    <td className="py-4 px-6 text-accent font-medium text-xs">
                      Direct microservice / API
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Requires manual export/import
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 px-6 font-semibold text-foreground text-xs font-mono uppercase">
                      Custom Workflow Limits
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Rigid vendor framework
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Fully modifiable Python/DB
                    </td>
                    <td className="py-4 px-6 text-accent font-medium text-xs">
                      Infinite flexibility
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Limited to basic custom fields
                    </td>
                  </tr>

                  <tr>
                    <td className="py-4 px-6 font-semibold text-foreground text-xs font-mono uppercase">
                      Portal Capabilities
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Expensive add-on communities
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      Built-in web portal framework
                    </td>
                    <td className="py-4 px-6 text-accent font-medium text-xs">
                      Tailored customer self-service
                    </td>
                    <td className="py-4 px-6 text-secondary text-xs">
                      None
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Detailed Breakdown of Each Architecture */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-display">
              Deep Dive: Architectural Models
            </h2>
            <p className="text-sm text-secondary mt-1">
              Analyze the trade-offs before locking your commercial operations into multi-year contracts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {crmModels.map((model) => (
              <div
                key={model.name}
                className="border border-border rounded-xl p-6 bg-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-foreground font-display">
                        {model.name}
                      </h3>
                      <p className="text-xs font-mono text-muted mt-0.5">
                        {model.category}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-secondary leading-relaxed mb-6 bg-[#F7F8FA] p-3 rounded-lg border border-border">
                    <strong className="text-foreground">Optimal Fit:</strong> {model.bestFor}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold mb-2 flex items-center">
                        <Check className="w-3.5 h-3.5 text-accent mr-1.5" /> Strengths
                      </h4>
                      <ul className="space-y-1.5 text-xs text-secondary pl-5 list-disc">
                        {model.pros.map((pro, i) => (
                          <li key={i}>{pro}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold mb-2 flex items-center">
                        <X className="w-3.5 h-3.5 text-red-500 mr-1.5" /> Limitations & Risks
                      </h4>
                      <ul className="space-y-1.5 text-xs text-secondary pl-5 list-disc">
                        {model.cons.map((con, i) => (
                          <li key={i}>{con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border mt-4 text-xs font-mono space-y-1.5 text-muted">
                  <div className="flex justify-between">
                    <span>Data Governance:</span>
                    <span className="text-foreground font-medium">{model.dataOwnership}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TCO Profile:</span>
                    <span className="text-foreground font-medium">{model.typicalTCO}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How Vipani Approaches CRM */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="border border-border rounded-xl p-8 sm:p-10 bg-[#101114] text-white">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                The Vipani Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display mt-3 mb-4">
                CRM should be a system of execution, not an administrative tax.
              </h2>
              <p className="text-sm text-[#A0A2AB] leading-relaxed mb-6">
                Most companies suffer from "CRM fatigue" because sales reps spend 40% of their day updating fields that don't help them close deals or trigger fulfillment. We advocate for connected architectures: when a quote is signed, the inventory is reserved, the project is spun up in ERP, and the invoice is created automatically.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/services/erp-solutions"
                  className="inline-flex items-center text-xs font-mono uppercase px-5 py-2.5 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors font-semibold"
                >
                  Explore ERP-Integrated CRM
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Link>
                <Link
                  href="/resources/crm-guide"
                  className="inline-flex items-center text-xs font-mono uppercase px-5 py-2.5 rounded-lg border border-[#2E313A] text-white hover:bg-white/5 transition-colors font-semibold"
                >
                  Read CRM Implementation Guide
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
