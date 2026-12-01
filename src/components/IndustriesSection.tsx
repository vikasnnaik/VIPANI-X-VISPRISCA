"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

interface IndustriesSectionProps {
  onOpenContact: (service?: string) => void;
}

export default function IndustriesSection({ onOpenContact }: IndustriesSectionProps) {
  return (
    <section id="industries" className="py-20 md:py-28 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Editorial Heading */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-3">
                Sector Specialization
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
                Technology shaped around{" "}
                <span className="text-gradient-accent">your industry.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact("Industry Consultation")}
              className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors group shrink-0"
            >
              <span>Discuss sector requirements</span>
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Varied Asymmetric Composition (Replacing Identical 3x2 Cards) */}
          <div className="space-y-8">
            {/* Row 1: 7-col Horizontal Featured Split + 5-col Tinted Feature */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Logistics & Distribution (7 cols) */}
              <Link
                href="/industries/logistics"
                className="lg:col-span-7 rounded-[28px] bg-white border border-border/80 shadow-subtle hover:shadow-card transition-all duration-300 p-8 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center group"
              >
                <div className="sm:col-span-6 space-y-3">
                  <div className="text-[11px] font-mono font-semibold text-[#2563EB] uppercase tracking-wider">
                    Wholesale &amp; Freight
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground font-display group-hover:text-[#2563EB] transition-colors">
                    Logistics &amp; Distribution
                  </h3>
                  <p className="text-sm text-[#525560] leading-relaxed">
                    Connecting regional warehouse stock, transfer orders, freight carriers, and trade credit terms cleanly.
                  </p>
                  <div className="pt-2 inline-flex items-center text-sm font-medium text-foreground group-hover:text-[#2563EB]">
                    <span>Explore logistics</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                <div className="sm:col-span-6 rounded-2xl bg-[#F4F6FB] border border-border-subtle p-4 h-44 flex items-center justify-center">
                  <svg viewBox="0 0 240 130" className="w-full h-full" fill="none">
                    <path d="M 24 98 L 76 70 L 136 78 L 196 34 L 222 26" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M 24 98 L 76 70 L 136 78 L 196 34 L 222 26 L 222 112 L 24 112 Z" fill="#2563EB" fillOpacity="0.09" />
                    <circle cx="76" cy="70" r="4.5" fill="#2563EB" />
                    <circle cx="136" cy="78" r="4.5" fill="#2563EB" />
                    <circle cx="196" cy="34" r="4.5" fill="#2563EB" />
                    <rect x="22" y="16" width="76" height="22" rx="11" fill="#FFFFFF" stroke="#E2E8F0" />
                    <text x="60" y="30" textAnchor="middle" className="text-[9px] font-medium fill-[#101114]">Multi-Hub Sync</text>
                  </svg>
                </div>
              </Link>

              {/* Manufacturing & Production (5 cols dark slate/cool panel) */}
              <Link
                href="/industries/manufacturing"
                className="lg:col-span-5 rounded-[28px] bg-[#EFEFF4] border border-border/80 p-8 sm:p-9 flex flex-col justify-between space-y-6 hover:bg-[#E7E8EE] transition-colors group"
              >
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono font-semibold text-[#059669] uppercase tracking-wider">
                    Shop Floor &amp; BOM
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground font-display group-hover:text-[#059669] transition-colors">
                    Manufacturing &amp; Production
                  </h3>
                  <p className="text-sm text-[#525560] leading-relaxed">
                    Multi-level bills of materials, work center routing, raw material reservations, and batch traceability.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-border p-4">
                  <svg viewBox="0 0 260 72" className="w-full h-16" fill="none">
                    <rect x="6" y="16" width="66" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                    <text x="39" y="31" textAnchor="middle" className="text-[9px] font-medium fill-[#101114]">Raw Stock</text>
                    <path d="M 72 28 H 96" stroke="#10B981" strokeWidth="1.5" />
                    <rect x="96" y="16" width="68" height="24" rx="6" fill="#ECFDF5" stroke="#10B981" />
                    <text x="130" y="31" textAnchor="middle" className="text-[9px] font-semibold fill-[#065F46]">Assembly</text>
                    <path d="M 164 28 H 188" stroke="#10B981" strokeWidth="1.5" />
                    <rect x="188" y="16" width="66" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                    <text x="221" y="31" textAnchor="middle" className="text-[9px] font-medium fill-[#101114]">Finished</text>
                  </svg>
                </div>

                <div className="inline-flex items-center text-sm font-medium text-foreground">
                  <span>Explore manufacturing</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </div>

            {/* Row 2: 7-col Editorial List + 5-col Featured Growth Callout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Editorial Stack for 3 Sectors */}
              <div className="lg:col-span-7 rounded-[28px] bg-white border border-border/80 divide-y divide-border overflow-hidden">
                {[
                  {
                    name: "Professional Services",
                    slug: "professional-services",
                    desc: "Milestone billing, contractor dispatch, and client document approval portals.",
                    color: "#7C3AED",
                  },
                  {
                    name: "Retail & Omnichannel",
                    slug: "retail",
                    desc: "Unified stock counts connecting physical storefronts, warehouses, and online catalogs.",
                    color: "#E11D48",
                  },
                  {
                    name: "Healthcare & Life Sciences",
                    slug: "healthcare",
                    desc: "Compliant digital intake, clinic coordination, and controlled inventory tracking.",
                    color: "#8B5CF6",
                  },
                ].map((sector) => (
                  <Link
                    key={sector.slug}
                    href={`/industries/${sector.slug}`}
                    className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBFD] transition-colors group"
                  >
                    <div className="space-y-1 max-w-lg">
                      <div className="flex items-center space-x-2.5">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: sector.color }} />
                        <h3 className="text-lg font-bold text-foreground font-display group-hover:text-[#2563EB] transition-colors">
                          {sector.name}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#525560] leading-relaxed pl-4.5">
                        {sector.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center text-xs sm:text-sm font-medium text-foreground group-hover:text-[#2563EB] shrink-0">
                      <span>Learn more</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </Link>
                ))}
              </div>

              {/* Growing SMEs & Mid-Market Visual Card (5 cols) */}
              <Link
                href="/industries/small-business"
                className="lg:col-span-5 rounded-[28px] bg-white border border-border/80 shadow-subtle hover:shadow-card transition-all duration-300 p-8 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono font-semibold text-[#2563EB] uppercase tracking-wider">
                    Scale Readiness
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground font-display group-hover:text-[#2563EB] transition-colors">
                    Growing SMEs &amp; Mid-Market
                  </h3>
                  <p className="text-sm text-[#525560] leading-relaxed">
                    Graduating off manual spreadsheets into integrated core ERPs and bespoke workflow software.
                  </p>
                </div>

                {/* Progression Stepped Bars */}
                <div className="rounded-2xl bg-[#FAFBFD] border border-border-subtle p-5">
                  <svg viewBox="0 0 240 84" className="w-full h-20" fill="none">
                    <rect x="14" y="54" width="38" height="22" rx="5" fill="#E2E8F0" />
                    <rect x="68" y="40" width="38" height="36" rx="5" fill="#BFDBFE" />
                    <rect x="122" y="26" width="38" height="50" rx="5" fill="#60A5FA" />
                    <rect x="176" y="10" width="42" height="66" rx="5" fill="#2563EB" />
                  </svg>
                </div>

                <div className="inline-flex items-center text-sm font-medium text-foreground group-hover:text-[#2563EB]">
                  <span>See SME roadmap</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
