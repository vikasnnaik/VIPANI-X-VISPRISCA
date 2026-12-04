import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, ShieldCheck, LifeBuoy, AlertCircle, CheckCircle2, ArrowRight, Server, Database } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "Support & Maintenance SLAs | Vipani",
  description:
    "Support plans with guaranteed response times and preventive maintenance for ERP, websites and custom software.",
  path: "/support",
});

const slaTiers = [
  {
    name: "Standard Operations",
    target: "Growing businesses with standard weekday working hours",
    hours: "Monday – Friday, 9:00 AM – 6:00 PM IST",
    p1Response: "< 4 Business Hours",
    p2Response: "< 1 Business Day",
    p3Response: "< 3 Business Days",
    inclusions: [
      "Operating system & library security patching",
      "Daily automated database backup verification",
      "SSL & domain certificate automated renewal monitoring",
      "Minor bug fixes and configuration adjustments",
      "Dedicated email support queue",
    ],
  },
  {
    name: "Critical Operations SLA",
    target: "Multi-shift warehouses, distribution hubs, and busy digital commerce",
    hours: "Monday – Saturday, 8:00 AM – 10:00 PM IST",
    p1Response: "< 1 Hour Guaranteed",
    p2Response: "< 4 Hours",
    p3Response: "< 1 Business Day",
    badge: "Most Common",
    inclusions: [
      "All Standard SLA inclusions",
      "Direct dedicated shared Slack / Teams channel",
      "Active performance and slow-query database monitoring",
      "Staging environment mirror for pre-release validation",
      "Monthly architectural health check & index maintenance",
      "Bi-weekly sprint allocations for workflow adjustments",
    ],
  },
  {
    name: "Enterprise 24/7 Dedicated",
    target: "Continuous manufacturing plants and multi-country operational platforms",
    hours: "24/7/365 On-Call Availability",
    p1Response: "< 15 Minutes (24/7)",
    p2Response: "< 2 Hours",
    p3Response: "< 8 Hours",
    inclusions: [
      "All Critical Operations inclusions",
      "24/7 emergency hotline with pager duty escalation",
      "Designated Named Lead Technical Architect",
      "Multi-region automated failover architecture",
      "Quarterly disaster recovery dry-run simulations",
      "Financial penalty backed uptime guarantees (99.9%)",
    ],
  },
];

const severities = [
  {
    level: "P1 — Critical Outage",
    definition: "Core transaction system completely down. Orders cannot be billed, warehouse cannot dispatch goods, or severe data loss risk.",
    action: "Immediate engineer dispatch. Work continues uninterrupted until workaround or fix is live.",
  },
  {
    level: "P2 — Major Impairment",
    definition: "Critical function severely degraded. System is operational, but essential workflows (e.g. barcode scanning, payment gateway) require manual fallback.",
    action: "High priority assignment during operating coverage window.",
  },
  {
    level: "P3 — Minor Defect",
    definition: "Non-critical functionality bug or cosmetic UI layout issue with an existing operational workaround.",
    action: "Scheduled in the nearest scheduled release or maintenance sprint.",
  },
  {
    level: "P4 — General Request",
    definition: "Feature suggestions, reporting queries, additional user permissions, or architectural advisory.",
    action: "Handled through regular backlog refinement sessions.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Link
            href="/"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-muted hover:text-accent mb-6 group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              Reliability & Maintenance
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-6">
              Support & Service Level Agreements
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              Software deployments do not end at launch. We provide contractual service level agreements, proactive infrastructure monitoring, and preventative maintenance so your core business operations never stall.
            </p>
          </div>
        </section>

        {/* SLA Tiers Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {slaTiers.map((tier) => (
              <div
                key={tier.name}
                className={`border rounded-xl p-8 bg-card flex flex-col justify-between shadow-sm relative ${
                  tier.badge ? "border-accent ring-1 ring-accent" : "border-border"
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3 right-6 bg-accent text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded font-semibold">
                    {tier.badge}
                  </span>
                )}

                <div>
                  <h2 className="text-xl font-bold text-foreground font-display mb-2">
                    {tier.name}
                  </h2>
                  <p className="text-xs text-secondary leading-relaxed mb-6">
                    {tier.target}
                  </p>

                  <div className="bg-[#F7F8FA] p-4 rounded-lg border border-border mb-6 space-y-2 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-muted">Coverage:</span>
                      <span className="text-foreground font-medium text-right">{tier.hours}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-border">
                      <span className="text-muted">P1 Response:</span>
                      <span className="text-accent font-bold">{tier.p1Response}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">P2 Response:</span>
                      <span className="text-foreground font-medium">{tier.p2Response}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-8">
                    <span className="text-xs font-mono uppercase tracking-wider text-muted font-semibold block">
                      Included Maintenance:
                    </span>
                    {tier.inclusions.map((inc, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-secondary">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-[#101114] text-white text-xs font-mono uppercase tracking-wider hover:bg-accent transition-colors font-semibold"
                  >
                    Select Plan in Proposal
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Severity Matrix */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="border border-border rounded-xl p-8 bg-card shadow-sm">
            <h3 className="text-xl font-bold text-foreground font-display mb-6">
              Contractual Incident Severity Definitions
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {severities.map((sev) => (
                <div key={sev.level} className="p-4 rounded-lg bg-[#F7F8FA] border border-border">
                  <span className="text-xs font-mono font-bold text-foreground block mb-1">
                    {sev.level}
                  </span>
                  <p className="text-xs text-secondary mb-3 leading-relaxed">
                    {sev.definition}
                  </p>
                  <div className="text-[11px] font-mono text-accent">
                    <strong>Vipani SLA Response:</strong> {sev.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preventative Maintenance Philosophy */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-border rounded-xl p-8 sm:p-10 bg-[#101114] text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                Proactive Engineering
              </span>
              <h3 className="text-2xl font-bold font-display text-white mt-2 mb-3">
                We believe the best support incident is the one that never happened.
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Our automated health probes continuously verify database replica lag, backup checksum validity, and disk capacity. We remediate potential bottlenecks before your operations team notices friction.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-6 py-3 rounded-lg bg-accent text-white text-xs font-mono uppercase tracking-wider hover:bg-accent-hover transition-colors font-semibold"
            >
              Discuss SLA Requirements &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
