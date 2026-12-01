"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

interface PortfolioSectionProps {
  onOpenContact: (service?: string) => void;
}

export default function PortfolioSection({ onOpenContact }: PortfolioSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const scenarios = [
    {
      num: "01",
      title: "Multi-Hub Inventory & Warehouse Unification",
      sector: "Logistics & Regional Distribution",
      accent: "#2563EB",
      bloom: "radial-gradient(28rem 20rem at 55% 45%, rgba(37, 99, 235, 0.14), transparent 72%)",
      challenge:
        "Regional distribution warehouses frequently maintain separate local stock records, creating inventory mismatches, delayed branch transfers, and manual spreadsheet reconciliation.",
      solution:
        "A unified cloud ERP ledger linking handheld barcode counts, automated inter-warehouse transfer vouchers, and direct shipping carrier dispatch webhooks.",
      workflowShift: [
        "Single multi-location inventory ledger across branches",
        "Automated reorder point purchase order drafts",
        "Direct synchronization between dispatch and accounting",
      ],
      href: "/services/erp-solutions",
      diagram: (
        <svg viewBox="0 0 460 240" className="w-full h-auto" fill="none">
          <rect x="24" y="34" width="112" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="80" y="54" textAnchor="middle" className="text-[10.5px] font-semibold fill-[#101114]">North Hub</text>
          <text x="80" y="68" textAnchor="middle" className="text-[9px] fill-[#666872]">Barcode Intake</text>

          <rect x="24" y="98" width="112" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="80" y="118" textAnchor="middle" className="text-[10.5px] font-semibold fill-[#101114]">West Hub</text>
          <text x="80" y="132" textAnchor="middle" className="text-[9px] fill-[#666872]">Stock Transfers</text>

          <rect x="24" y="162" width="112" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="80" y="182" textAnchor="middle" className="text-[10.5px] font-semibold fill-[#101114]">South Depot</text>
          <text x="80" y="196" textAnchor="middle" className="text-[9px] fill-[#666872]">Cycle Counts</text>

          <path d="M 136 56 C 175 56, 175 120, 206 120" stroke="#2563EB" strokeWidth="1.6" />
          <path d="M 136 120 H 206" stroke="#2563EB" strokeWidth="1.6" />
          <path d="M 136 184 C 175 184, 175 120, 206 120" stroke="#2563EB" strokeWidth="1.6" />

          {/* Unified Cloud ERP Core */}
          <rect x="206" y="76" width="118" height="88" rx="16" fill="#2563EB" />
          <text x="265" y="115" textAnchor="middle" className="text-[11px] font-bold fill-white">Unified ERP</text>
          <text x="265" y="132" textAnchor="middle" className="text-[9px] fill-blue-100">Stock &amp; GL Core</text>

          <path d="M 324 120 H 356" stroke="#10B981" strokeWidth="1.8" />
          <rect x="356" y="66" width="84" height="44" rx="10" fill="#FFFFFF" stroke="#10B981" />
          <text x="398" y="86" textAnchor="middle" className="text-[10px] font-semibold fill-[#101114]">Carriers</text>
          <text x="398" y="99" textAnchor="middle" className="text-[8.5px] fill-[#059669]">Waybill Sync</text>

          <path d="M 324 120 C 340 120, 340 156, 356 156" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="356" y="134" width="84" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="398" y="154" textAnchor="middle" className="text-[10px] font-semibold fill-[#101114]">Billing</text>
          <text x="398" y="167" textAnchor="middle" className="text-[8.5px] fill-[#666872]">Auto Invoices</text>
        </svg>
      ),
    },
    {
      num: "02",
      title: "B2B Wholesale Catalog & Credit Portal",
      sector: "Industrial Supply & Wholesale",
      accent: "#7C3AED",
      bloom: "radial-gradient(28rem 20rem at 55% 45%, rgba(124, 58, 237, 0.14), transparent 72%)",
      challenge:
        "Commercial trade buyers often submit bulk repeat orders over email and phone, forcing sales teams to verify contract pricing and inventory availability manually.",
      solution:
        "A dedicated B2B ordering portal supporting account-specific price books, Net-30 trade credit limits, quick-order SKU matrices, and automatic ERP order posting.",
      workflowShift: [
        "Contract price tiers applied automatically per account",
        "Real-time stock hold against nearest warehouse hub",
        "Instant pro-forma and GST/VAT compliant invoice generation",
      ],
      href: "/services/ecommerce-development",
      diagram: (
        <svg viewBox="0 0 460 240" className="w-full h-auto" fill="none">
          <rect x="24" y="42" width="122" height="156" rx="12" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
          <text x="40" y="66" className="text-[10px] font-bold fill-[#7C3AED]">TRADE PORTAL</text>
          <rect x="38" y="80" width="94" height="24" rx="6" fill="#F5F3FF" />
          <text x="48" y="96" className="text-[9.5px] font-medium fill-[#101114]">SKU Matrix Entry</text>
          <rect x="38" y="112" width="94" height="24" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="48" y="128" className="text-[9.5px] font-medium fill-[#101114]">Contract Tier A</text>
          <rect x="38" y="148" width="94" height="26" rx="13" fill="#7C3AED" />
          <text x="85" y="164" textAnchor="middle" className="text-[9.5px] font-semibold fill-white">Submit Order</text>

          <path d="M 146 120 H 190" stroke="#7C3AED" strokeWidth="1.8" />
          <rect x="190" y="72" width="122" height="96" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.6" />
          <text x="251" y="102" textAnchor="middle" className="text-[10.5px] font-bold fill-[#101114]">Validation Engine</text>
          <rect x="206" y="116" width="90" height="18" rx="5" fill="#F5F3FF" />
          <text x="251" y="128" textAnchor="middle" className="text-[9px] font-medium fill-[#6D28D9]">Net-30 Credit Check</text>
          <rect x="206" y="140" width="90" height="18" rx="5" fill="#ECFDF5" />
          <text x="251" y="152" textAnchor="middle" className="text-[9px] font-medium fill-[#065F46]">Stock Reserved</text>

          <path d="M 312 120 H 352" stroke="#2563EB" strokeWidth="1.8" />
          <rect x="352" y="84" width="88" height="72" rx="12" fill="#101114" />
          <text x="396" y="116" textAnchor="middle" className="text-[10.5px] font-bold fill-white">ERP Ledger</text>
          <text x="396" y="132" textAnchor="middle" className="text-[9px] fill-gray-400">Fulfillment + AR</text>
        </svg>
      ),
    },
    {
      num: "03",
      title: "Field Operations & Client Workflow Console",
      sector: "Professional & Field Services",
      accent: "#10B981",
      bloom: "radial-gradient(28rem 20rem at 55% 45%, rgba(16, 185, 129, 0.14), transparent 72%)",
      challenge:
        "Service teams often coordinate site visits, work approvals, and billing across disconnected chat threads and spreadsheets, losing billable hours.",
      solution:
        "A role-based operations console unifying staff dispatch schedules, mobile customer sign-offs, and automated milestone invoicing.",
      workflowShift: [
        "Structured task dispatch and field technician schedules",
        "Digital customer sign-off captured on mobile web",
        "Approved milestones pushed straight to accounts receivable",
      ],
      href: "/services/custom-software",
      diagram: (
        <svg viewBox="0 0 460 240" className="w-full h-auto" fill="none">
          <rect x="26" y="48" width="124" height="144" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="42" y="72" className="text-[10px] font-bold fill-[#059669]">DISPATCH QUEUE</text>
          <rect x="40" y="86" width="96" height="26" rx="6" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="50" y="102" className="text-[9px] font-semibold fill-[#065F46]">Job #104 Assigned</text>
          <rect x="40" y="120" width="96" height="26" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="50" y="136" className="text-[9px] font-medium fill-[#101114]">Parts Allocated</text>
          <rect x="40" y="154" width="96" height="24" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="50" y="169" className="text-[9px] font-medium fill-[#666872]">RBAC Audit Active</text>

          <path d="M 150 120 H 192" stroke="#10B981" strokeWidth="1.8" />
          <rect x="192" y="54" width="102" height="132" rx="14" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.6" />
          <text x="243" y="80" textAnchor="middle" className="text-[10px] font-bold fill-[#101114]">Field App</text>
          <rect x="208" y="94" width="70" height="46" rx="8" fill="#ECFDF5" />
          <text x="243" y="120" textAnchor="middle" className="text-[9px] font-semibold fill-[#065F46]">Sign-Off</text>
          <rect x="208" y="150" width="70" height="20" rx="10" fill="#10B981" />
          <text x="243" y="163" textAnchor="middle" className="text-[9px] font-semibold fill-white">Approve</text>

          <path d="M 294 120 H 338" stroke="#2563EB" strokeWidth="1.8" />
          <rect x="338" y="76" width="98" height="88" rx="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="387" y="112" textAnchor="middle" className="text-[10.5px] font-bold fill-[#101114]">Client Portal</text>
          <text x="387" y="128" textAnchor="middle" className="text-[9px] fill-[#2563EB]">Milestone Billed</text>
          <text x="387" y="143" textAnchor="middle" className="text-[8.5px] fill-[#666872]">PDF &amp; History</text>
        </svg>
      ),
    },
  ];

  const active = scenarios[selectedIdx];

  return (
    <section id="work" className="py-20 md:py-28 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-3">
                Illustrative System Scenarios
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
                Architecture blueprints{" "}
                <span className="text-gradient-accent">in context.</span>
              </h2>
            </div>

            <Link
              href="/resources/use-cases"
              className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors group shrink-0"
            >
              <span>Browse operational use cases</span>
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Scenario Selector Tabs */}
          <div className="flex overflow-x-auto gap-3 pb-2 mb-8 scrollbar-none">
            {scenarios.map((sc, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={sc.num}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-5 py-3 rounded-full text-xs sm:text-sm font-medium border transition-all shrink-0 flex items-center space-x-2.5 ${
                    isSelected
                      ? "bg-[#101114] text-white border-[#101114] shadow-subtle"
                      : "bg-white text-[#525560] border-border hover:text-foreground"
                  }`}
                >
                  <span className="font-mono text-xs opacity-75">{sc.num}</span>
                  <span>{sc.title}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Scenario Blueprint Split Stage */}
          <div className="rounded-[28px] bg-white border border-border/80 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left 6 Cols: Scenario Story & Architecture Details */}
            <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold uppercase tracking-wider" style={{ color: active.accent }}>
                    Illustrative Model {active.num} · {active.sector}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                  {active.title}
                </h3>

                <div className="space-y-4 text-sm text-[#525560] leading-relaxed">
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-foreground mb-1">
                      Common Operational Friction
                    </div>
                    <p>{active.challenge}</p>
                  </div>

                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider" style={{ color: active.accent }}>
                      Reference Architecture
                    </div>
                    <p className="mt-1 text-foreground/90">{active.solution}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border-subtle space-y-2">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-muted">
                    Workflow Integration Scope
                  </div>
                  {active.workflowShift.map((point) => (
                    <div key={point} className="flex items-center space-x-2 text-xs text-foreground/85 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: active.accent }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={active.href}
                  className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors"
                >
                  <span>Inspect related service</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenContact(active.title)}
                  className="px-5 py-2.5 rounded-full bg-[#101114] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors"
                >
                  Discuss a similar build
                </button>
              </div>
            </div>

            {/* Right 6 Cols: Scenario-Specific Visual Topology Blueprint */}
            <div
              className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border-subtle"
              style={{ backgroundImage: active.bloom, backgroundColor: "#FAFBFD" }}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-muted mb-4">
                <span>SYSTEM ARCHITECTURE DIAGRAM</span>
                <span className="bg-white px-2.5 py-0.5 rounded-full border border-border">
                  Representative Example
                </span>
              </div>

              <div className="my-auto py-4">
                {active.diagram}
              </div>

              <div className="pt-4 border-t border-border-subtle text-[11px] text-muted">
                Note: Representative system models illustrating Vipani&apos;s engineering approach—not claimed client implementations.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
