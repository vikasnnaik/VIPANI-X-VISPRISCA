"use client";

import React, { useState } from "react";
import Reveal from "@/components/ui/Reveal";

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Understand & audit.",
      short: "Workflow discovery",
      description:
        "We spend focused time with your operational leaders and staff to map bottlenecks, verify accounting rules, and define what needs to change before writing code.",
      color: "#2563EB",
      bloom: "radial-gradient(28rem 24rem at 55% 45%, rgba(37, 99, 235, 0.22), rgba(124, 58, 237, 0.08) 55%, transparent 75%)",
    },
    {
      num: "02",
      title: "Architect & scope.",
      short: "Fixed milestones",
      description:
        "We produce a transparent technical blueprint, database schema plan, and milestone schedule—eliminating hidden fees and over-engineered dependencies.",
      color: "#7C3AED",
      bloom: "radial-gradient(28rem 24rem at 50% 45%, rgba(124, 58, 237, 0.22), rgba(217, 119, 6, 0.1) 55%, transparent 75%)",
    },
    {
      num: "03",
      title: "Build & migrate.",
      short: "Controlled rollout",
      description:
        "We build custom interfaces, configure ERP modules, test integrations against real operational edge cases, and migrate historical records cleanly.",
      color: "#10B981",
      bloom: "radial-gradient(28rem 24rem at 50% 50%, rgba(16, 185, 129, 0.2), rgba(37, 99, 235, 0.1) 55%, transparent 75%)",
    },
    {
      num: "04",
      title: "Deploy & support.",
      short: "Continuous stewardship",
      description:
        "Every deployment is versioned, documented, and rolled out with hands-on staff training plus direct engineering continuity afterward.",
      color: "#D97706",
      bloom: "radial-gradient(28rem 24rem at 45% 50%, rgba(37, 99, 235, 0.16), rgba(217, 119, 6, 0.18) 55%, transparent 75%)",
    },
  ];

  const current = steps[activeStep];

  return (
    <section id="process" className="py-20 md:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Editorial Heading */}
          <div className="max-w-3xl mb-12">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">
              Delivery Methodology
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
              How it works.{" "}
              <span className="text-gradient-accent">Four phases.</span>
            </h2>
          </div>

          {/* VisPrisca-Inspired Interactive Split Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Selectable Phases */}
            <div className="lg:col-span-5 space-y-3">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`w-full text-left rounded-2xl p-6 transition-all duration-300 ${
                      isActive
                        ? "bg-[#EFEFF4] shadow-xs"
                        : "bg-transparent hover:bg-[#EFEFF4]/50"
                    }`}
                  >
                    <div
                      className="text-xs font-mono font-semibold mb-2 transition-colors"
                      style={{ color: isActive ? step.color : "#8C90A0" }}
                    >
                      {step.num}
                    </div>
                    <h3
                      className={`text-2xl sm:text-[1.65rem] font-bold tracking-tight font-display transition-colors ${
                        isActive ? "text-foreground" : "text-[#8C90A0]"
                      }`}
                    >
                      {step.title}
                    </h3>
                    {isActive && (
                      <p className="text-sm text-[#525560] leading-relaxed mt-3">
                        {step.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Illuminated Interactive Visual Stage */}
            <div className="lg:col-span-7">
              <div
                className="relative rounded-[28px] bg-white border border-border/80 shadow-card min-h-[380px] sm:min-h-[430px] p-8 sm:p-10 flex flex-col justify-between overflow-hidden transition-all duration-500"
                style={{ backgroundImage: current.bloom }}
              >
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-medium uppercase tracking-[0.15em]">
                    Phase {current.num} · {current.short}
                  </span>
                  <span className="font-mono text-[11px] bg-white/80 px-2.5 py-1 rounded-full border border-border">
                    Interactive View
                  </span>
                </div>

                {/* Phase-Specific Minimalist UI Illustration */}
                <div className="my-auto py-8">
                  {activeStep === 0 && (
                    <div className="max-w-md mx-auto space-y-4">
                      <div className="flex items-center justify-center gap-2.5 flex-wrap">
                        {["Sales Intake", "Warehouse", "Accounting", "Dispatch"].map((tag, i) => (
                          <span
                            key={tag}
                            className={`px-4 py-2 rounded-full text-xs font-medium border shadow-xs transition-all ${
                              i === 2
                                ? "bg-[#2563EB] text-white border-[#2563EB]"
                                : "bg-white text-foreground border-border"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="bg-white/95 rounded-2xl border border-border p-5 shadow-subtle space-y-3">
                        <div className="flex items-center justify-between text-xs text-muted">
                          <span>Operational Audit Scope</span>
                          <span className="text-[#2563EB] font-medium">Map Friction Points</span>
                        </div>
                        <div className="h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                          <div className="h-full w-3/4 bg-[#2563EB] rounded-full" />
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 pt-1 text-[11px] text-secondary">
                          <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle">
                            Ledger &amp; Tax Rules Verified
                          </div>
                          <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle">
                            Manual Spreadsheets Flagged
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div className="max-w-md mx-auto space-y-4">
                      <div className="bg-white/95 rounded-2xl border border-border p-6 shadow-subtle space-y-5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-foreground">Architecture &amp; Milestone Plan</span>
                          <span className="text-[11px] font-mono text-[#7C3AED] bg-purple-50 px-2.5 py-0.5 rounded-full">
                            Approved Blueprint
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                          <div className="p-3 rounded-xl bg-[#F5F3FF] border border-purple-200 font-medium text-foreground">
                            Data Model
                          </div>
                          <div className="p-3 rounded-xl bg-white border border-border font-medium text-muted">
                            API Bridge
                          </div>
                          <div className="p-3 rounded-xl bg-white border border-border font-medium text-muted">
                            Interface UX
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border-subtle text-xs">
                          <span className="text-muted">Scope Boundaries</span>
                          <span className="px-3 py-1 rounded-full bg-[#101114] text-white text-[11px] font-medium">
                            Fixed Deliverables
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="max-w-md mx-auto space-y-3">
                      {[
                        { label: "Core Database & ERP Schema", state: "Configured", color: "#10B981" },
                        { label: "Custom Portals & Webhooks", state: "Integrated", color: "#2563EB" },
                        { label: "Historical Data Migration", state: "Validated", color: "#7C3AED" },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="bg-white/95 rounded-2xl border border-border px-5 py-4 shadow-subtle flex items-center justify-between"
                        >
                          <div className="flex items-center space-x-3">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: row.color }}
                            />
                            <span className="text-sm font-medium text-foreground">{row.label}</span>
                          </div>
                          <span className="text-xs font-mono text-muted px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-border-subtle">
                            {row.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="max-w-md mx-auto space-y-3">
                      {[
                        { label: "Staff Training & Playbooks", action: "Documented" },
                        { label: "Versioned Release Control", action: "Auditable" },
                        { label: "Direct Engineering Continuity", action: "Active" },
                      ].map((item, i) => (
                        <div
                          key={item.label}
                          className="bg-white/95 rounded-2xl border border-border px-5 py-3.5 shadow-subtle flex items-center justify-between"
                          style={{ opacity: 1 - i * 0.12 }}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                            <span className="text-sm font-medium text-foreground">{item.label}</span>
                          </div>
                          <span className="text-[11px] font-medium text-[#2563EB] border border-blue-200 bg-blue-50/70 px-3 py-1 rounded-full">
                            {item.action}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-border-subtle">
                  <span>Click any phase on the left to inspect deliverables</span>
                  <div className="flex space-x-1.5">
                    {steps.map((s, idx) => (
                      <button
                        key={s.num}
                        type="button"
                        aria-label={`Select phase ${s.num}`}
                        onClick={() => setActiveStep(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          activeStep === idx ? "w-6 bg-foreground" : "w-1.5 bg-border"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
