import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DashboardVideo from "@/components/videos/DashboardVideo";
import { dashboardVideos } from "@/data/videos";
import { ArrowRight, Check, Layers, Cpu, Database, Cloud, ShieldCheck, GitBranch } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Technology Platform & Ecosystem | Vipani",
  description:
    "The technology stack, architectures and integration patterns Vipani uses to build ERP, web and custom software.",
  path: "/platform",
});

export default function PlatformPage() {
  const techStack = [
    {
      category: "Frontend & Interfaces",
      tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma Design Tokens", "HTML5 Canvas"],
      description: "Sub-second client rendering, accessible semantics, responsive touch design, and zero bloat.",
    },
    {
      category: "Backend & APIs",
      tools: ["Node.js", "Python / FastAPI", "GraphQL", "REST Webhooks", "Docker Containers", "Redis Caching"],
      description: "Modular microservices, high-throughput asynchronous workers, and strict API schemas.",
    },
    {
      category: "Relational Databases & Data",
      tools: ["PostgreSQL", "MySQL", "Prisma ORM", "TimescaleDB", "Database Replication", "Encrypted Backups"],
      description: "ACID-compliant transaction processing, point-in-time recovery, and multi-zone durability.",
    },
    {
      category: "ERP & Business Core",
      tools: ["Odoo (Community & Enterprise)", "ERPNext", "NetSuite Integration", "REST Data Bus", "SQL Ledgers"],
      description: "Extensible business engines with zero vendor lock-in, customized strictly to company logic.",
    },
    {
      category: "Automation & Integration",
      tools: ["n8n", "Python Automation Scripts", "OpenAI / Claude APIs", "Custom Webhook Relays", "Zapier / Make"],
      description: "Event-driven document extraction, line-item verification, and cross-platform handoffs.",
    },
    {
      category: "Cloud & Infrastructure",
      tools: ["Amazon Web Services (AWS)", "Google Cloud (GCP)", "Microsoft Azure", "Terraform", "GitHub Actions"],
      description: "Zero-downtime CI/CD deployments, VPC network isolation, and automated telemetry monitoring.",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-12 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Implementation Ecosystem & Technical Architecture
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              The Vipani technology ecosystem.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We do not lock clients into proprietary black-box platforms. Instead, we engineer, configure, and integrate modern business systems using proven, open, and scalable technologies that you fully control.
            </p>
          </div>

          {/* 3 Core Architecture Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 bg-white rounded-2xl border border-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F7F8FA] border border-border flex items-center justify-center text-brand-600 font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground font-display">1. Commercial Touchpoints</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Fast web applications, customer portals, B2B wholesale ordering catalogs, and mobile-responsive dispatch interfaces built with Next.js and TypeScript.
              </p>
            </div>

            <div className="p-7 bg-white rounded-2xl border border-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F7F8FA] border border-border flex items-center justify-center text-brand-600 font-bold">
                <GitBranch className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground font-display">2. Automation & Integration Bus</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Reliable API bridges, webhook relays, and intelligent document extraction pipelines connecting third-party software, banks, and couriers.
              </p>
            </div>

            <div className="p-7 bg-white rounded-2xl border border-border space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F7F8FA] border border-border flex items-center justify-center text-brand-600 font-bold">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground font-display">3. Relational ERP Foundation</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                ACID-compliant relational databases, multi-company general ledgers, multi-location inventory controls, and auditable accounting workflows.
              </p>
            </div>
          </div>

          {/* Real Platform Walkthrough Demonstration */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Live Architecture Demonstration
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
              See the integration architecture in action.
            </h2>
            <DashboardVideo video={dashboardVideos[0]} />
          </div>

          {/* Supported Technology Stack Matrix */}
          <div className="space-y-8 pt-10 border-t border-border">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Engineering Stack
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Technologies We Build & Integrate With
              </h2>
              <p className="text-sm text-muted max-w-2xl mt-1">
                We select technologies based on stability, developer community health, documentation quality, and long-term maintainability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {techStack.map((stack) => (
                <div key={stack.category} className="p-6 bg-white rounded-xl border border-border space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-foreground font-display">{stack.category}</h3>
                    <p className="text-xs text-muted leading-relaxed">{stack.description}</p>
                  </div>
                  <div className="pt-3 border-t border-border/80 flex flex-wrap gap-1.5">
                    {stack.tools.map((tool) => (
                      <span key={tool} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F7F8FA] border border-border text-foreground/80">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security & Data Governance */}
          <div className="p-8 bg-white rounded-2xl border border-border space-y-6">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-brand-600 font-semibold">
              <ShieldCheck className="w-4 h-4 text-brand-500" />
              <span>Data Governance & Architecture Security</span>
            </div>
            <h3 className="text-xl font-bold text-foreground font-display">
              Built on least-privilege principles and full code ownership.
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-muted leading-relaxed">
              <div>
                <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-1">
                  100% Client Ownership
                </span>
                You own all custom source code, databases, and configuration scripts. No proprietary lock-in.
              </div>
              <div>
                <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-1">
                  Least-Privilege Security
                </span>
                Role-based access controls, encrypted database storage, and network VPC isolation protect company data.
              </div>
              <div>
                <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-1">
                  Automated Redundancy
                </span>
                Hourly snapshot backups and multi-zone replication guarantee business continuity during outages.
              </div>
            </div>
          </div>

          {/* Conversion CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Evaluate your technical architecture
              </h3>
              <p className="text-sm text-[#8C90A0]">
                We provide a comprehensive review of your current systems, integration bottlenecks, and cloud costs.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-[#101114] font-mono text-xs font-semibold hover:bg-brand-500 hover:text-white transition-colors shrink-0"
            >
              Request Architecture Review
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
