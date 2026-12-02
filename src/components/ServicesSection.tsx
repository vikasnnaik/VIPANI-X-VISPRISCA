"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

interface ServicesSectionProps {
  onOpenContact: (service?: string) => void;
}

export default function ServicesSection({ onOpenContact }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Editorial Heading */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-3">
                Core Capabilities
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
                Everything you need.
                <br />
                <span className="text-gradient-accent">Built to connect.</span>
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors group shrink-0"
            >
              <span>All 8 service disciplines</span>
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="space-y-8">
            {/* 01 — FEATURED FULL-WIDTH EDITORIAL SHOWCASE: ERP & ENTERPRISE SYSTEMS */}
            <div className="rounded-[28px] bg-white border border-border/80 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 p-8 sm:p-11 space-y-6">
                <div className="flex items-center space-x-2.5 text-xs font-mono text-[#2563EB] font-semibold">
                  <span>01</span>
                  <span className="w-4 h-px bg-[#2563EB]/40" />
                  <span className="uppercase tracking-wider">Flagship Practice</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-display leading-[1.1]">
                  ERP &amp; Enterprise Business Systems
                </h3>

                <p className="text-sm sm:text-base text-[#525560] leading-relaxed">
                  Unite finance, procurement, multi-warehouse inventory, CRM, and production reporting into one auditable ledger built around your commercial rules.
                </p>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 text-xs font-medium text-foreground/85">
                  {[
                    "General Ledger & Multi-Entity",
                    "Multi-Warehouse Inventory",
                    "3-Way PO Matching",
                    "Production & BOM Costing",
                  ].map((item) => (
                    <div key={item} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href="/services/erp-solutions"
                    className="inline-flex items-center px-6 py-3 rounded-full bg-[#101114] text-white text-xs sm:text-sm font-medium hover:bg-[#2563EB] transition-colors"
                  >
                    <span>Explore ERP Solutions</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenContact("ERP Solutions")}
                    className="text-xs sm:text-sm font-medium text-muted hover:text-foreground transition-colors"
                  >
                    Schedule ERP audit
                  </button>
                </div>
              </div>

              {/* Right 7 Cols: Dimensional SVG ERP Architecture Artwork */}
              <div
                className="lg:col-span-7 h-full min-h-[300px] sm:min-h-[360px] p-6 sm:p-10 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-border-subtle relative overflow-hidden"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 52% 50%, rgba(37, 99, 235, 0.14), rgba(124, 58, 237, 0.05) 52%, transparent 75%)",
                  backgroundColor: "#FAFBFD",
                }}
              >
                <svg viewBox="0 0 540 280" className="w-full h-auto max-h-[300px]" fill="none">
                  {/* Concentric Architectural Orbits */}
                  <circle cx="270" cy="140" r="118" stroke="#2563EB" strokeOpacity="0.12" strokeWidth="1" />
                  <circle cx="270" cy="140" r="84" stroke="#2563EB" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="270" cy="140" r="52" stroke="#2563EB" strokeOpacity="0.18" strokeWidth="1" />

                  {/* Spoke Trajectories */}
                  <path d="M 270 140 L 95 55" stroke="#CBD5E1" strokeWidth="1.5" />
                  <path d="M 270 140 L 95 225" stroke="#CBD5E1" strokeWidth="1.5" />
                  <path d="M 270 140 L 58 140" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M 270 140 L 445 55" stroke="#CBD5E1" strokeWidth="1.5" />
                  <path d="M 270 140 L 445 225" stroke="#CBD5E1" strokeWidth="1.5" />
                  <path d="M 270 140 L 482 140" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />

                  {/* 6 Connected ERP Modules */}
                  {[
                    { x: 35, y: 38, w: 120, title: "Finance & GL", dot: "#2563EB" },
                    { x: 14, y: 123, w: 112, title: "Procurement", dot: "#D97706" },
                    { x: 35, y: 208, w: 120, title: "Production", dot: "#4F46E5" },
                    { x: 385, y: 38, w: 120, title: "Inventory", dot: "#10B981" },
                    { x: 414, y: 123, w: 112, title: "CRM & Sales", dot: "#7C3AED" },
                    { x: 385, y: 208, w: 120, title: "Reporting", dot: "#E11D48" },
                  ].map((m) => (
                    <g key={m.title}>
                      <rect x={m.x} y={m.y} width={m.w} height="34" rx="17" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
                      <circle cx={m.x + 18} cy={m.y + 17} r="4.5" fill={m.dot} />
                      <text x={m.x + 30} y={m.y + 21} className="text-[11px] font-semibold fill-[#101114]">
                        {m.title}
                      </text>
                    </g>
                  ))}

                  {/* Central Unified Ledger Hub */}
                  <circle cx="270" cy="140" r="34" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
                  <circle cx="270" cy="140" r="22" fill="#2563EB" />
                  <text x="270" y="144" textAnchor="middle" className="text-[10px] font-bold tracking-wider fill-white">
                    ERP
                  </text>
                </svg>
              </div>
            </div>

            {/* 02 & 03 — ASYMMETRIC SPLIT: WEBSITE DEVELOPMENT (7 COLS) + CUSTOM SOFTWARE (5 COLS DARK) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* 02 Website Development: Clean Editorial Viewport Showcase */}
              <div className="lg:col-span-7 rounded-[28px] bg-white border border-border/80 shadow-subtle p-8 sm:p-10 flex flex-col justify-between space-y-8 group">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-3 max-w-md">
                    <div className="flex items-center space-x-2 text-xs font-mono text-[#7C3AED] font-semibold">
                      <span>02</span>
                      <span className="w-3 h-px bg-[#7C3AED]/40" />
                      <span className="uppercase tracking-wider">Digital Brand Presence</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                      Website Development
                    </h3>
                    <p className="text-sm text-[#525560] leading-relaxed">
                      Fast, responsive corporate websites engineered with Next.js and headless CMS to convey authority across desktop and mobile without template bloat.
                    </p>
                  </div>

                  <Link
                    href="/services/website-development"
                    className="inline-flex items-center text-xs font-medium px-4 py-2 rounded-full bg-[#F7F7F5] hover:bg-[#7C3AED] hover:text-white text-foreground transition-colors shrink-0 self-start"
                  >
                    <span>Explore web</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>

                {/* Desktop + Mobile Viewport Stage */}
                <div
                  className="rounded-2xl border border-border-subtle p-5 sm:p-6 overflow-hidden"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 65% 40%, rgba(124, 58, 237, 0.12), transparent 65%)",
                    backgroundColor: "#FAF9FD",
                  }}
                >
                  <svg viewBox="0 0 460 190" className="w-full h-auto" fill="none">
                    {/* Desktop Browser Frame */}
                    <rect x="12" y="12" width="328" height="166" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
                    <line x1="12" y1="34" x2="340" y2="34" stroke="#F1F5F9" />
                    <circle cx="28" cy="23" r="3" fill="#CBD5E1" />
                    <circle cx="38" cy="23" r="3" fill="#CBD5E1" />
                    <circle cx="48" cy="23" r="3" fill="#CBD5E1" />
                    <rect x="120" y="18" width="120" height="10" rx="5" fill="#F8FAFC" />

                    {/* Hero Layout inside browser */}
                    <rect x="30" y="50" width="124" height="12" rx="6" fill="#101114" />
                    <rect x="30" y="68" width="96" height="12" rx="6" fill="#7C3AED" />
                    <rect x="30" y="90" width="140" height="6" rx="3" fill="#CBD5E1" />
                    <rect x="30" y="101" width="110" height="6" rx="3" fill="#E2E8F0" />
                    <rect x="30" y="118" width="66" height="18" rx="9" fill="#101114" />

                    {/* Modular CMS blocks */}
                    <rect x="188" y="48" width="132" height="66" rx="8" fill="#F5F3FF" stroke="#DDD6FE" />
                    <rect x="188" y="124" width="62" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                    <rect x="258" y="124" width="62" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />

                    {/* Overlapping Mobile Frame */}
                    <rect x="358" y="34" width="90" height="144" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeOpacity="0.55" strokeWidth="1.6" />
                    <rect x="392" y="42" width="22" height="3" rx="1.5" fill="#E2E8F0" />
                    <rect x="370" y="56" width="54" height="9" rx="4.5" fill="#101114" />
                    <rect x="370" y="70" width="40" height="9" rx="4.5" fill="#7C3AED" />
                    <rect x="370" y="88" width="66" height="46" rx="7" fill="#F5F3FF" />
                    <rect x="370" y="144" width="46" height="14" rx="7" fill="#101114" />
                  </svg>
                </div>
              </div>

              {/* 03 Custom Software: Deep Dark Slate Contrast Showcase */}
              <div className="lg:col-span-5 rounded-[28px] bg-[#101626] text-white p-8 sm:p-10 flex flex-col justify-between space-y-6 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(24rem 20rem at 85% 15%, rgba(99, 102, 241, 0.22), transparent 65%)",
                  }}
                />

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono text-indigo-300 font-semibold">
                    <span>03</span>
                    <span className="w-3 h-px bg-indigo-400/40" />
                    <span className="uppercase tracking-wider">Bespoke Architecture</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight font-display">
                    Custom Software &amp; Portals
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    Tailored internal dispatch consoles, client self-service portals, and PostgreSQL architectures you own outright.
                  </p>
                </div>

                {/* Layered Interface Architecture Graphic */}
                <div className="relative z-10 rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2.5">
                  {[
                    { title: "Client Self-Service Portal", role: "Auth + Invoices", dot: "#818CF8" },
                    { title: "Operations Dispatch Board", role: "Role-Based Access", dot: "#34D399" },
                    { title: "Relational Data Layer", role: "PostgreSQL Schema", dot: "#60A5FA" },
                  ].map((row) => (
                    <div
                      key={row.title}
                      className="rounded-xl bg-[#182238] border border-white/10 px-4 py-3 flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: row.dot }} />
                        <span className="text-xs font-semibold text-white">{row.title}</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#94A3B8]">{row.role}</span>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 pt-2 flex items-center justify-between">
                  <Link
                    href="/services/custom-software"
                    className="inline-flex items-center text-sm font-medium text-white hover:text-indigo-300 transition-colors"
                  >
                    <span>Explore custom software</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                  <span className="text-[11px] font-mono text-[#64748B]">100% Owned IP</span>
                </div>
              </div>
            </div>

            {/* 04 — HORIZONTAL WORKFLOW SPREAD: AI & AUTOMATION */}
            <div className="rounded-[28px] bg-[#EFEFF4]/85 border border-border/80 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center space-x-2 text-xs font-mono text-[#059669] font-semibold">
                  <span>04</span>
                  <span className="w-3 h-px bg-[#059669]/40" />
                  <span className="uppercase tracking-wider">Process Engineering</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                  AI &amp; Workflow Automation
                </h3>
                <p className="text-sm text-[#525560] leading-relaxed">
                  Replace manual PDF entry and copy-paste reconciliation with structured document extraction, webhook sync, and human-in-the-loop validation gates.
                </p>
                <div className="pt-1">
                  <Link
                    href="/services/ai-automation"
                    className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#059669] transition-colors"
                  >
                    <span>Explore AI &amp; Automation</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { step: "01", label: "Ingest", desc: "Invoices & POs" },
                    { step: "02", label: "Extract", desc: "Structured Parsing" },
                    { step: "03", label: "Verify", desc: "Approval Rules" },
                    { step: "04", label: "Sync", desc: "ERP Ledger Post" },
                  ].map((stage, i) => (
                    <div
                      key={stage.step}
                      className="rounded-2xl bg-white border border-border p-4 shadow-subtle flex flex-col justify-between min-h-[112px]"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#059669] font-semibold">
                        <span>{stage.step}</span>
                        {i < 3 && <span className="text-muted hidden sm:inline">→</span>}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-foreground font-display">{stage.label}</div>
                        <div className="text-[11px] text-[#525560] mt-0.5">{stage.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 05 & 06 — COMPACT ARCHITECTURAL ROWS + SUPPORTING SERVICES (NO REPEATED CARDS) */}
            <div className="rounded-[28px] bg-white border border-border/80 divide-y divide-border overflow-hidden">
              {[
                {
                  num: "05",
                  title: "E-Commerce & B2B Wholesale Ordering",
                  desc: "Contract price books, Net-30 trade credit limits, quick-order SKU matrices, and multi-warehouse inventory reservation.",
                  slug: "ecommerce-development",
                  color: "#E11D48",
                  tag: "Catalog · Trade Credit · Fulfillment",
                },
                {
                  num: "06",
                  title: "Cloud Infrastructure & DevOps",
                  desc: "Multi-zone deployments, automated CI/CD rollouts, standby database replication, and private VPC architecture.",
                  slug: "cloud-devops",
                  color: "#0F172A",
                  tag: "Multi-Zone VPC · Backups · CI/CD",
                },
                {
                  num: "07",
                  title: "UI/UX Design & Design Systems",
                  desc: "Operational interface ergonomics, interactive component libraries, and Figma-to-React production engineering.",
                  slug: "ui-ux-design",
                  color: "#8B5CF6",
                  tag: "Design Tokens · Accessibility · UX",
                },
                {
                  num: "08",
                  title: "IT Consulting & Managed Support",
                  desc: "Fractional technical advisory, vendor audits, fleet security governance, and engineering-backed SLA support.",
                  slug: "it-consulting",
                  color: "#D97706",
                  tag: "Advisory · Escalation SLA · Audits",
                },
                {
                  num: "09",
                  title: "Meta Ads (Facebook & Instagram)",
                  desc: "Full-funnel Facebook and Instagram campaigns with Pixel + Conversions API tracking, creative testing, and leads synced to your CRM.",
                  slug: "meta-ads",
                  color: "#1877F2",
                  tag: "Leads · ROAS · Creative Testing",
                },
                {
                  num: "10",
                  title: "Affiliate & Referral Marketing",
                  desc: "Commission-based partner programs with tracked links and coupon codes, fraud checks, and automated payouts — you pay only for real sales.",
                  slug: "affiliate-marketing",
                  color: "#10B981",
                  tag: "Partners · Tracking · Payouts",
                },
              ].map((svc) => (
                <div
                  key={svc.slug}
                  className="p-6 sm:px-9 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#FAFBFD] transition-colors group"
                >
                  <div className="lg:col-span-4 flex items-center space-x-3.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: svc.color }}
                    />
                    <div>
                      <div className="text-[11px] font-mono text-muted">{svc.num}</div>
                      <h3 className="text-lg font-bold text-foreground font-display group-hover:text-[#2563EB] transition-colors">
                        {svc.title}
                      </h3>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-xs sm:text-sm text-[#525560] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4">
                    <span className="text-[11px] font-mono text-muted hidden xl:inline">
                      {svc.tag}
                    </span>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center text-xs sm:text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors shrink-0"
                    >
                      <span>View service</span>
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
