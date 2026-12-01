"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Database, GitBranch, LayoutGrid } from "lucide-react";

interface HeroProps {
  onOpenContact: (service?: string) => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  const [activeLayer, setActiveLayer] = useState<number>(2);
  const prefersReduced = useReducedMotion();

  const architectureLayers = [
    {
      id: "touchpoints",
      step: "01",
      title: "Commercial & Customer Layer",
      short: "Websites, B2B Portals & Ordering",
      subtitle: "Authoritative digital interfaces connecting buyers, partners, and field staff.",
      icon: LayoutGrid,
      color: "#7C3AED",
      bgTint: "rgba(124, 58, 237, 0.08)",
      components: [
        "Corporate Web Flagships (Next.js & Headless CMS)",
        "B2B Wholesale Ordering & Contract Portals",
        "Customer Invoice & Document Self-Service",
        "Field Service & Mobile Dispatch Consoles",
      ],
    },
    {
      id: "integration",
      step: "02",
      title: "Workflow Automation & Pipelines",
      short: "Document AI & Cross-System Sync",
      subtitle: "Event-driven pipelines eliminating manual re-keying across disconnected tools.",
      icon: GitBranch,
      color: "#10B981",
      bgTint: "rgba(16, 185, 129, 0.08)",
      components: [
        "Bidirectional Cross-System Webhook Bridges",
        "Invoice & Purchase Order Document Extraction",
        "Automated Inventory Reservation Triggers",
        "Exception Queues with Human Review Gates",
      ],
    },
    {
      id: "core",
      step: "03",
      title: "Enterprise Core & ERP Foundation",
      short: "Finance, Inventory & Operations",
      subtitle: "One unified ledger of operational truth designed around your business rules.",
      icon: Database,
      color: "#2563EB",
      bgTint: "rgba(37, 99, 235, 0.08)",
      components: [
        "General Ledger & Multi-Entity Accounting",
        "Multi-Location Inventory & Stock Valuations",
        "Procurement & 3-Way Invoice Matching",
        "Production Work Orders & Bill of Materials",
      ],
    },
  ];

  const current = architectureLayers[activeLayer];

  return (
    <section className="relative isolate overflow-hidden pt-24 sm:pt-28 pb-16 md:pb-20">
      {/* Architectural Radial Perspective Rays + Subtle Horizon Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] -z-10 overflow-hidden"
      >
        <svg
          className="w-full h-full opacity-[0.45]"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
        >
          <g stroke="#D9DBE3" strokeWidth="1">
            <line x1="720" y1="540" x2="-120" y2="-40" />
            <line x1="720" y1="540" x2="140" y2="-40" />
            <line x1="720" y1="540" x2="380" y2="-40" />
            <line x1="720" y1="540" x2="560" y2="-40" />
            <line x1="720" y1="540" x2="720" y2="-40" />
            <line x1="720" y1="540" x2="880" y2="-40" />
            <line x1="720" y1="540" x2="1060" y2="-40" />
            <line x1="720" y1="540" x2="1300" y2="-40" />
            <line x1="720" y1="540" x2="1560" y2="-40" />
          </g>
          <circle cx="720" cy="540" r="260" stroke="#E2E4EC" strokeWidth="1" />
          <circle cx="720" cy="540" r="440" stroke="#E7E8EF" strokeWidth="1" />
          <circle cx="720" cy="540" r="640" stroke="#ECEEF3" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tighter, High-Impact Centered Editorial Headline (Always Visible on SSR/FCP) */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-5xl mx-auto"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted mb-4">
            Business Technology &amp; Digital Transformation · VisPrisca
          </p>

          <h1 className="text-[2.6rem] sm:text-[3.75rem] lg:text-[4.25rem] font-extrabold tracking-[-0.04em] text-foreground font-display leading-[1.04] mb-5">
            Build <span className="text-[#2563EB]">smarter.</span>{" "}
            <span className="sm:whitespace-nowrap">Operate better.</span>
            <br />
            Grow <span className="text-[#2563EB]">FASTER.</span>
          </h1>

          <p className="text-sm sm:text-[17px] text-[#525560] max-w-2xl mx-auto leading-relaxed mb-7">
            From ERP implementations and workflow automation to custom software and corporate web platforms, we engineer connected systems that turn operational friction into commercial momentum.
          </p>

          {/* Clean Pill CTA + Editorial Link */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7 mb-9">
            <button
              onClick={() => onOpenContact()}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#101114] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors shadow-sm"
            >
              <span>Schedule a consultation</span>
            </button>

            <a
              href="#services"
              className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors group"
            >
              <span>Explore capabilities</span>
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Above-the-Fold Connected Architecture Visual Stage (Always Visible on SSR/FCP) */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-[1160px] mx-auto"
        >
          <div className="relative rounded-3xl bg-white/95 border border-border shadow-card overflow-hidden">
            {/* Soft Ambient Radial Bloom tied to Selected Layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(38rem 24rem at 50% 42%, ${current.bgTint}, transparent 72%)`,
              }}
            />

            {/* Header Strip */}
            <div className="relative z-10 px-6 sm:px-8 pt-5 pb-1 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">
              <span>Connected Business Architecture · Interactive Model</span>
              <span className="font-semibold text-foreground">
                {current.step} — {current.title}
              </span>
            </div>

            {/* Prominent Architectural Orbital Flow Canvas (Now Fully Visible Above the Fold) */}
            <div className="relative z-10 px-4 sm:px-8 py-3">
              <svg
                viewBox="0 0 1000 250"
                className="w-full h-auto min-h-[185px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Illustration showing business operations connecting through technology and integration pipelines into growth outcomes"
              >
                {/* Left Input Trajectories */}
                <path
                  d="M 192 48 C 320 48, 360 124, 456 124"
                  stroke={activeLayer === 2 ? "#2563EB" : "#D4D7E0"}
                  strokeWidth={activeLayer === 2 ? "2.2" : "1.5"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M 192 98 C 310 98, 360 124, 456 124"
                  stroke={activeLayer === 1 ? "#10B981" : "#D4D7E0"}
                  strokeWidth={activeLayer === 1 ? "2.2" : "1.5"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M 192 150 C 310 150, 360 128, 456 128"
                  stroke={activeLayer === 0 ? "#7C3AED" : "#D4D7E0"}
                  strokeWidth={activeLayer === 0 ? "2.2" : "1.5"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M 192 202 C 320 202, 360 128, 456 128"
                  stroke="#D97706"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />

                {!prefersReduced && (
                  <>
                    <path
                      d="M 192 48 C 320 48, 360 124, 456 124"
                      stroke="#2563EB"
                      strokeWidth="2.2"
                      strokeDasharray="6 14"
                      className="animate-dash-flow"
                      opacity={activeLayer === 2 ? 0.95 : 0.25}
                    />
                    <path
                      d="M 192 98 C 310 98, 360 124, 456 124"
                      stroke="#10B981"
                      strokeWidth="2.2"
                      strokeDasharray="6 14"
                      className="animate-dash-flow"
                      opacity={activeLayer === 1 ? 0.95 : 0.25}
                    />
                    <path
                      d="M 192 150 C 310 150, 360 128, 456 128"
                      stroke="#7C3AED"
                      strokeWidth="2.2"
                      strokeDasharray="6 14"
                      className="animate-dash-flow"
                      opacity={activeLayer === 0 ? 0.95 : 0.25}
                    />
                  </>
                )}

                {/* Right Outcome Trajectories */}
                <path
                  d="M 544 124 C 640 124, 680 48, 808 48"
                  stroke={activeLayer === 2 ? "#2563EB" : "#D4D7E0"}
                  strokeWidth={activeLayer === 2 ? "2.2" : "1.5"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M 544 124 C 640 124, 680 98, 808 98"
                  stroke={activeLayer === 1 ? "#10B981" : "#D4D7E0"}
                  strokeWidth={activeLayer === 1 ? "2.2" : "1.5"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M 544 128 C 640 128, 680 150, 808 150"
                  stroke={activeLayer === 0 ? "#7C3AED" : "#D4D7E0"}
                  strokeWidth={activeLayer === 0 ? "2.2" : "1.5"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M 544 128 C 640 128, 680 202, 808 202"
                  stroke="#D97706"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />

                {/* Left Nodes: Business Inputs */}
                {[
                  { y: 28, label: "ERP & Finance", sub: "Ledgers & Accounting", layer: 2, color: "#2563EB" },
                  { y: 78, label: "AI & Workflows", sub: "Document Pipelines", layer: 1, color: "#10B981" },
                  { y: 130, label: "Web & Commerce", sub: "Portals & Storefronts", layer: 0, color: "#7C3AED" },
                  { y: 182, label: "Cloud & DevOps", sub: "Resilient Hosting", layer: 2, color: "#D97706" },
                ].map((node) => {
                  const isActive = activeLayer === node.layer;
                  return (
                    <g
                      key={node.label}
                      className="cursor-pointer"
                      onClick={() => setActiveLayer(node.layer)}
                    >
                      <rect
                        x="20"
                        y={node.y}
                        width="172"
                        height="38"
                        rx="11"
                        fill={isActive ? "#F8FAFC" : "#FFFFFF"}
                        stroke={isActive ? node.color : "#E5E6EB"}
                        strokeWidth={isActive ? "1.6" : "1"}
                      />
                      <circle cx="38" cy={node.y + 19} r="4.5" fill={node.color} />
                      <text x="52" y={node.y + 17} className="text-[11px] font-semibold fill-[#101114]">
                        {node.label}
                      </text>
                      <text x="52" y={node.y + 29} className="text-[9px] fill-[#666872]">
                        {node.sub}
                      </text>
                    </g>
                  );
                })}

                {/* Center Dimensional Orbital Hub */}
                <circle cx="500" cy="126" r="78" stroke={current.color} strokeOpacity="0.14" strokeWidth="1" />
                <circle cx="500" cy="126" r="56" stroke={current.color} strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="500" cy="126" r="38" fill="#FFFFFF" stroke={current.color} strokeWidth="2.2" />
                <circle cx="500" cy="126" r="24" fill={current.color} />
                <circle cx="500" cy="126" r="8" fill="#FFFFFF" />
                <text x="500" y="224" textAnchor="middle" className="text-[10px] font-semibold tracking-[0.16em] uppercase fill-[#101114]">
                  Connected Core
                </text>

                {/* Right Nodes: Growth Outcomes */}
                {[
                  { y: 28, label: "Single Ledger Truth", sub: "Auditable financials", color: "#2563EB", active: activeLayer === 2 },
                  { y: 78, label: "Automated Handoffs", sub: "Zero manual re-entry", color: "#10B981", active: activeLayer === 1 },
                  { y: 130, label: "Digital Authority", sub: "Fast web & B2B UX", color: "#7C3AED", active: activeLayer === 0 },
                  { y: 182, label: "Operational Scale", sub: "Ownable codebases", color: "#D97706", active: false },
                ].map((out) => (
                  <g key={out.label}>
                    <rect
                      x="808"
                      y={out.y}
                      width="172"
                      height="38"
                      rx="11"
                      fill={out.active ? "#F8FAFC" : "#FFFFFF"}
                      stroke={out.active ? out.color : "#E5E6EB"}
                      strokeWidth={out.active ? "1.6" : "1"}
                    />
                    <text x="824" y={out.y + 17} className="text-[11px] font-semibold fill-[#101114]">
                      {out.label}
                    </text>
                    <text x="824" y={out.y + 29} className="text-[9px] fill-[#666872]">
                      {out.sub}
                    </text>
                    <circle cx="964" cy={out.y + 19} r="4" fill={out.color} fillOpacity="0.85" />
                  </g>
                ))}
              </svg>
            </div>

            {/* Interactive Layer Tabs + Selected Layer Deliverables */}
            <div className="relative z-10 border-t border-border bg-[#FBFBFA] p-4 sm:p-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {architectureLayers.map((layer, index) => {
                    const Icon = layer.icon;
                    const isSelected = activeLayer === index;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayer(index)}
                        className={`text-left p-3 rounded-xl border transition-all duration-200 ${
                          isSelected
                            ? "bg-white border-border shadow-subtle"
                            : "bg-transparent border-transparent hover:bg-white/60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className="w-6 h-6 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${layer.color}14`, color: layer.color }}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[10px] font-mono text-muted">{layer.step}</span>
                        </div>
                        <div className="text-xs font-semibold text-foreground leading-snug">
                          {layer.title}
                        </div>
                        <div className="text-[11px] text-muted mt-0.5 line-clamp-1">
                          {layer.short}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-5 bg-white rounded-xl border border-border p-3.5 space-y-2">
                  <p className="text-xs text-[#525560] leading-relaxed">
                    {current.subtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1.5 border-t border-border-subtle">
                    {current.components.map((item) => (
                      <div key={item} className="flex items-start space-x-1.5 text-[11px] text-foreground/85">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: current.color }}
                        />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
