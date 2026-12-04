import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowLeft, Handshake, Cpu, Layers, CheckCircle2, ArrowRight, ShieldCheck, Network } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "Partnership Program | Vipani",
  description:
    "Partner with Vipani: technology vendors, consultants and agencies working with us to deliver ERP, software and growth projects.",
  path: "/partners",
});

const partnerTiers = [
  {
    icon: Cpu,
    title: "Technology & Cloud Infrastructure Partners",
    description:
      "Cloud hosting providers, managed database operators, and security providers whose infrastructure powers our client deployments.",
    examples: "PostgreSQL, Linux Foundations, Edge Networks, Managed Kubernetes",
    benefits: [
      "Direct architectural co-engineering",
      "Benchmark testing on high-throughput enterprise workloads",
      "Joint whitepapers on database and application performance",
    ],
  },
  {
    icon: Layers,
    title: "ERP & Open-Source Framework Specialists",
    description:
      "Developers, maintainers, and agencies working in the Python/Frappe, Next.js, and headless commerce ecosystems.",
    examples: "ERPNext Community, Headless CMS Contributors, Python Core Engineers",
    benefits: [
      "Sub-contracted specialized module development",
      "Code contribution back to open-source upstreams",
      "Shared talent bench for enterprise scale projects",
    ],
  },
  {
    icon: Network,
    title: "Operational & Management Consultants",
    description:
      "Chartered accountants, supply chain strategists, and fractional COOs who advise businesses on digital transformation.",
    examples: "Independent CPAs, Logistics Auditors, Operations Advisory Firms",
    benefits: [
      "Reliable engineering execution partner for client mandates",
      "Transparent referral commissions or white-label implementation",
      "Pre-implementation technical scoping assistance",
    ],
  },
];

export default function PartnersPage() {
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
              Ecosystem & Collaboration
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-6">
              The Vipani Partner Network
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              We collaborate with domain consultants, infrastructure platforms, and open-source specialists to engineer robust software solutions for growing enterprises.
            </p>
          </div>
        </section>

        {/* Partner Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partnerTiers.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.title}
                  className="border border-border rounded-xl p-8 bg-card flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#101114] text-white flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>

                    <h2 className="text-xl font-bold text-foreground font-display mb-3">
                      {tier.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-secondary leading-relaxed mb-6">
                      {tier.description}
                    </p>

                    <div className="bg-[#F7F8FA] p-3 rounded-lg border border-border mb-6">
                      <span className="text-[11px] font-mono text-muted uppercase tracking-wider block mb-1">
                        Domain Scope:
                      </span>
                      <p className="text-xs text-foreground font-medium">{tier.examples}</p>
                    </div>

                    <div className="space-y-2 mb-6">
                      <span className="text-xs font-mono uppercase tracking-wider text-muted font-semibold block">
                        Partnership Inclusions:
                      </span>
                      {tier.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start space-x-2 text-xs text-secondary">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-[#101114] text-white text-xs font-mono uppercase tracking-wider hover:bg-accent transition-colors font-semibold"
                    >
                      Inquire About Partnering
                      <ArrowRight className="w-3.5 h-3.5 ml-2" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Commitment */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-border rounded-xl p-8 sm:p-10 bg-[#101114] text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                Transparent Alliances
              </span>
              <h3 className="text-2xl font-bold font-display text-white mt-2 mb-3">
                Zero kickback obscurity. Complete technical honesty.
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                We believe in genuine co-delivery. When an operational consultant brings us into an engagement, we respect their client relationship and execute with ruthless technical precision.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-6 py-3 rounded-lg bg-accent text-white text-xs font-mono uppercase tracking-wider hover:bg-accent-hover transition-colors font-semibold"
            >
              Discuss a Joint Opportunity &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
