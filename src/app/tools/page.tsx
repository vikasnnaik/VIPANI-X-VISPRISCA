import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckSquare, TrendingUp, Layers, HelpCircle, ShieldCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "Free Business Technology Tools & Calculators | Vipani",
  description:
    "Free calculators: estimate website costs, calculate automation ROI, and check your ERP readiness — no sign-up needed.",
  path: "/tools",
});

const tools = [
  {
    id: "website-cost-estimator",
    title: "Interactive Website Cost Estimator",
    category: "Scoping & Budgeting",
    description:
      "Configure pages, content modeling, custom portals, third-party integrations, and multi-language requirements to receive an instant, transparent engineering estimate and delivery timeline.",
    href: "/tools/website-cost-estimator",
    icon: Calculator,
    badge: "Instant Estimate",
    metrics: "Takes 2 minutes · Immediate cost and timeline breakdown",
  },
  {
    id: "automation-roi-calculator",
    title: "Business Automation ROI Calculator",
    category: "Financial Feasibility",
    description:
      "Input team size, manual repetitive hours spent per week on data entry/reconciliation, and average hourly payroll to calculate annual capital saved and payback period.",
    href: "/tools/automation-roi-calculator",
    icon: TrendingUp,
    badge: "Financial Modeling",
    metrics: "Takes 1 minute · Calculates annual hours & capital saved",
  },
  {
    id: "erp-readiness-assessment",
    title: "ERP Implementation Readiness Assessment",
    category: "Operational Diagnostic",
    description:
      "A structured 10-point audit evaluating process documentation, data cleanliness, leadership ownership, and chart of accounts maturity to predict implementation risk.",
    href: "/tools/erp-readiness-assessment",
    icon: CheckSquare,
    badge: "Risk Scoring",
    metrics: "Takes 3 minutes · Generates maturity score & advisory checklist",
  },
];

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Interactive Planning Suite
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mt-4 mb-6">
              Free tools.{" "}
              <span className="text-gradient-accent">No sign-up.</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              We believe in engineering transparency before any commercial engagement. Use our interactive calculators and assessment tools to model project budgets, calculate automation returns, and stress-test operational maturity.
            </p>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.id}
                  className="border border-border rounded-xl p-8 bg-card flex flex-col justify-between hover:border-accent/40 transition-all shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-lg bg-[#101114] text-white flex items-center justify-center">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider bg-[#F7F8FA] border border-border px-2.5 py-1 rounded text-muted font-medium">
                        {tool.badge}
                      </span>
                    </div>

                    <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold block mb-2">
                      {tool.category}
                    </span>

                    <h2 className="text-xl font-bold text-foreground font-display mb-3">
                      {tool.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-secondary leading-relaxed mb-6">
                      {tool.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <p className="text-[11px] font-mono text-muted mb-4">
                      {tool.metrics}
                    </p>
                    <Link
                      href={tool.href}
                      className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-[#101114] text-white text-xs font-mono uppercase tracking-wider hover:bg-accent transition-colors font-semibold"
                    >
                      Launch Tool
                      <ArrowRight className="w-3.5 h-3.5 ml-2" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Transparency Commitment */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-border rounded-xl p-8 bg-[#F7F8FA] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-foreground font-display">
                No Gated Walls or Mandatory Phone Calls
              </h3>
              <p className="text-xs sm:text-sm text-secondary">
                Our calculators run locally in your browser. All formula calculations are immediate, transparent, and can be exported as clean specifications.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 text-xs font-mono uppercase px-5 py-2.5 rounded-lg border border-border bg-white text-foreground hover:border-foreground transition-colors font-semibold"
            >
              Review Full Pricing Principles &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
