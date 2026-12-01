"use client";

import React from "react";
import { ArrowRight, Check, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

interface WhyVipaniSectionProps {
  onOpenContact: (service?: string) => void;
}

export default function WhyVipaniSection({ onOpenContact }: WhyVipaniSectionProps) {
  const principles = [
    {
      num: "01",
      title: "Business problem first, software second",
      description:
        "We analyze your operational rules and margin drivers before writing a line of code—never recommending complexity where simpler architecture wins.",
    },
    {
      num: "02",
      title: "Single-partner engineering continuity",
      description:
        "Rather than juggling separate agencies for ERP setup, custom portals, websites, and automation pipelines, you work with one accountable engineering team.",
    },
    {
      num: "03",
      title: "Sovereign codebase & open standards",
      description:
        "Built on TypeScript, Next.js, modern PostgreSQL, and documented APIs so your company owns clean, auditable technology with zero lock-in.",
    },
    {
      num: "04",
      title: "Measured by operational clarity",
      description:
        "Success means fewer manual spreadsheet reconciliations, faster order fulfillment, and leadership visibility you can verify.",
    },
  ];

  return (
    <section id="why-vipani" className="py-24 md:py-32 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Oversized Manifesto + Contrast Visual */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">
                  Why Vipani
                </div>
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mb-5">
                  Not just software.
                  <br />
                  <span className="text-gradient-blue">A better way to operate.</span>
                </h2>
                <p className="text-base text-[#525560] leading-relaxed">
                  Growing teams are often forced to choose between rigid templates that break under real workflows and bloated consultancies billing endlessly by the hour.
                </p>
              </div>

              {/* Minimal Architectural Comparison Board */}
              <div className="rounded-3xl bg-[#F7F7F5] border border-border p-6 space-y-5">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                    Fragmented Stack
                  </div>
                  <div className="space-y-2 text-xs text-[#525560]">
                    {[
                      "Disconnected tools bridged by manual CSVs",
                      "Proprietary SaaS lock-in & rising seat fees",
                    ].map((txt) => (
                      <div key={txt} className="flex items-center space-x-2">
                        <X className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span>{txt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border space-y-2.5">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                    Vipani Unified Architecture
                  </div>
                  <div className="space-y-2 text-xs font-medium text-foreground">
                    {[
                      "Unified database linking finance, stock & web",
                      "Full repository & intellectual property ownership",
                    ].map((txt) => (
                      <div key={txt} className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span>{txt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenContact()}
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#101114] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors"
              >
                <span>Schedule a consultation</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>

            {/* Right Column: Clean Editorial Numbered Principles */}
            <div className="lg:col-span-7 divide-y divide-border border-y border-border">
              {principles.map((p) => (
                <div key={p.num} className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <div className="sm:col-span-2 text-xs font-mono font-semibold text-[#2563EB] pt-1">
                    {p.num}
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-foreground font-display">
                      {p.title}
                    </h3>
                    <p className="text-sm text-[#525560] leading-relaxed">
                      {p.description}
                    </p>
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
