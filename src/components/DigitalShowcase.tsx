"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Monitor, Smartphone } from "lucide-react";
import AmbientVideo from "@/components/videos/AmbientVideo";

interface DigitalShowcaseProps {
  onOpenContact: (service?: string) => void;
}

export default function DigitalShowcase({ onOpenContact }: DigitalShowcaseProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"desktop" | "tablet">("desktop");
  const [demoStep, setDemoStep] = useState<number>(0);

  const archetypes = [
    {
      id: "portals",
      category: "Internal Systems",
      title: "Operations & Workforce Consoles",
      color: "#6366F1", // Indigo
      accentBadge: "bg-indigo-50 text-indigo-700 border-indigo-200",
      description:
        "Custom web applications engineered to replace spreadsheet chaos. We build tools that allow dispatchers, warehouse staff, and operational teams to manage orders, schedule resources, and coordinate daily tasks without friction.",
      useCases: [
        "Warehouse dispatch & logistics management boards",
        "Role-based staff permissions and task queues",
        "Operational status boards with live database updates",
        "Direct bidirectional API sync to ERP and ledgers",
      ],
      interfaceFocus: "Designed for daily internal use with minimal clicks and zero unnecessary visual bloat.",
      previewTabs: ["Active Orders", "Fleet Dispatch", "Staff Allocation", "Audit Logs"],
    },
    {
      id: "client-portals",
      category: "Customer Experience",
      title: "Client & Partner Portals",
      color: "#8B5CF6", // Violet
      accentBadge: "bg-purple-50 text-purple-700 border-purple-200",
      description:
        "Self-service digital environments where commercial clients and partners can track project milestones, download invoices, review contracts, and submit service requests securely.",
      useCases: [
        "Secure account access and PDF statement downloads",
        "Document sharing & multi-party approval workflows",
        "Milestone tracking and clear project timelines",
        "Automated email notifications on status shifts",
      ],
      interfaceFocus: "Polished, brand-consistent client portals that convey commercial authority and eliminate routine support emails.",
      previewTabs: ["Client Statement", "Contract Files", "Approvals Queue", "Support Tickets"],
    },
    {
      id: "commerce",
      category: "B2B Commerce",
      title: "Wholesale & Trade Ordering Catalogs",
      color: "#F18D83", // Coral
      accentBadge: "bg-red-50 text-red-700 border-red-200",
      description:
        "High-throughput ordering platforms designed specifically for trade accounts. Features contract tier pricing, Net-30 credit limits, bulk SKU matrix reordering, and direct inventory reservations.",
      useCases: [
        "Contract-specific tier pricing & trade credit rules",
        "Bulk quick-order entry matrix by SKU codes",
        "Live stock reservation across regional warehouse hubs",
        "Automated packing slip and invoice generation",
      ],
      interfaceFocus: "Optimized for high-volume purchasing rather than consumer novelty, ensuring repeat orders take seconds.",
      previewTabs: ["SKU Matrix", "Contract Price Book", "Net-30 Checkout", "Order History"],
    },
    {
      id: "corporate-web",
      category: "Digital Brand",
      title: "Corporate Websites & Flagship Presences",
      color: "#39B8A7", // Teal
      accentBadge: "bg-teal-50 text-teal-700 border-teal-200",
      description:
        "Websites engineered for serious mid-market companies. Clean typography, confident editorial layouts, and fast load times that communicate credibility to enterprise prospects, investors, and partners.",
      useCases: [
        "Modern headless architecture (Next.js 14 App Router)",
        "Structured Sanity/Strapi CMS content modeling",
        "Strict technical SEO foundation & URL redirect maps",
        "Mobile-first responsive layout parity",
      ],
      interfaceFocus: "Clear, authoritative communication that reflects the true caliber and capabilities of your enterprise.",
      previewTabs: ["Live Page Preview", "Editorial CMS", "SEO Audit", "Core Web Vitals"],
    },
  ];

  const current = archetypes[activeTab];

  return (
    <section id="digital-showcase" className="py-20 md:py-24 bg-white border-b border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">
            Digital Products &amp; Web Platforms
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mb-6">
            From operational requirement{" "}
            <span className="text-gradient-blue">to functional product.</span>
          </h2>
          <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
            We design and develop custom digital experiences that solve concrete operational challenges—connecting teams, eliminating manual handoffs, and establishing authoritative digital touchpoints.
          </p>
        </div>

        {/* Archetype Pill Selector */}
        <div className="flex overflow-x-auto space-x-2.5 mb-12 scrollbar-none pb-2">
          {archetypes.map((archetype, idx) => {
            const isSelected = activeTab === idx;
            return (
              <button
                key={archetype.id}
                onClick={() => {
                  setActiveTab(idx);
                  setDemoStep(0);
                }}
                className={`py-2.5 px-5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 shrink-0 flex items-center space-x-2 border ${
                  isSelected
                    ? "bg-[#101114] text-white border-[#101114] shadow-subtle"
                    : "bg-[#F7F7F5] text-[#525560] hover:text-foreground border-border"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isSelected ? "#FFFFFF" : archetype.color }}
                />
                <span>{archetype.category}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Layout Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Context & Capabilities (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border font-semibold ${current.accentBadge}`}>
                  Archetype 0{activeTab + 1}
                </span>
                <span className="text-xs font-mono text-muted">Bespoke Architecture</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display mb-3">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-border space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-foreground font-semibold block">
                Interface Standard:
              </span>
              <p className="text-xs text-secondary leading-relaxed">
                {current.interfaceFocus}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                Core Deliverables
              </div>
              <div className="space-y-2">
                {current.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-start text-xs text-foreground/80 space-x-2">
                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: current.color }} />
                    <span>{useCase}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <button
                type="button"
                onClick={() => onOpenContact(`Digital Product: ${current.title}`)}
                className="inline-flex items-center text-xs font-medium text-white px-6 py-3 rounded-full bg-[#101114] hover:bg-[#2563EB] transition-colors shadow-sm"
              >
                <span>Discuss {current.title.split(" ")[0]} Project</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Moving Browser Window Mockup (7 cols) */}
          <div className="lg:col-span-7 bg-[#F7F8FA] rounded-2xl border border-border p-6 flex flex-col justify-between shadow-sm">
            {/* Window Chrome Header with Viewport Toggles */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                </div>
                <span className="text-xs font-mono text-muted pl-2 truncate hidden sm:inline">
                  Interface Layout Preview
                </span>
              </div>

              {/* Viewport Width Controls */}
              <div className="flex items-center space-x-1 bg-white p-1 rounded-lg border border-border">
                <button
                  type="button"
                  onClick={() => setViewMode("desktop")}
                  className={`p-1.5 rounded text-xs font-mono flex items-center space-x-1 ${
                    viewMode === "desktop" ? "bg-[#F7F8FA] text-foreground font-bold" : "text-muted"
                  }`}
                  title="Desktop Widescreen Preview"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("tablet")}
                  className={`p-1.5 rounded text-xs font-mono flex items-center space-x-1 ${
                    viewMode === "tablet" ? "bg-[#F7F8FA] text-foreground font-bold" : "text-muted"
                  }`}
                  title="Responsive Tablet Layout"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Responsive</span>
                </button>
              </div>
            </div>

            {/* Dynamic Application Panels */}
            <div
              className={`transition-all duration-300 mx-auto w-full ${
                viewMode === "tablet" ? "max-w-md border-x border-border/80 px-2" : "w-full"
              }`}
            >
              {/* Internal Mockup Navigation Bar */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-border text-xs font-mono">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: current.color }} />
                  <span className="font-bold text-foreground">{current.title}</span>
                </div>
                <div className="flex space-x-1 text-[10px]">
                  {current.previewTabs.map((tab, i) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setDemoStep(i)}
                      className={`px-2 py-0.5 rounded transition-colors ${
                        demoStep === i ? "bg-[#101114] text-white font-bold" : "text-muted hover:text-foreground"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Viewport Content */}
              <div className="bg-white rounded-xl border border-border p-4 mb-4">
                <div className="flex justify-between items-center text-[10px] font-mono text-muted mb-2">
                  <span>ACTIVE VIEW: {current.previewTabs[demoStep].toUpperCase()}</span>
                  <span className="text-foreground font-medium">DESIGN SCHEMATIC</span>
                </div>

                {/* UI Illustration Panel */}
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="p-3 bg-[#F7F8FA] rounded-lg border border-border flex justify-between items-center">
                    <div>
                      <span className="font-bold text-foreground">Commercial Account Workspace</span>
                      <p className="text-[11px] text-muted font-sans">Structured operational interface</p>
                    </div>
                    <span
                      className="text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold"
                      style={{ backgroundColor: `${current.color}15`, color: current.color }}
                    >
                      Active
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="bg-[#F7F8FA] p-2 rounded border border-border">
                      <span className="text-[10px] text-muted block">Architecture</span>
                      <span className="font-bold text-foreground">Next.js 14</span>
                    </div>
                    <div className="bg-[#F7F8FA] p-2 rounded border border-border">
                      <span className="text-[10px] text-muted block">Database</span>
                      <span className="font-bold text-foreground">PostgreSQL</span>
                    </div>
                    <div className="bg-[#F7F8FA] p-2 rounded border border-border">
                      <span className="text-[10px] text-muted block">Hosting</span>
                      <span className="font-bold text-foreground">Private VPC</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ambient Software Viewport */}
              <div className="mt-2">
                <AmbientVideo
                  title={`${current.title} Interface Walkthrough`}
                  type={current.id === "commerce" ? "ecommerce" : current.id === "corporate-web" ? "web" : "software"}
                  aspectRatio="aspect-[16/9]"
                  badge="Interface Layout"
                />
              </div>
            </div>

            {/* Quality Standard Bar */}
            <div className="pt-4 border-t border-border mt-4 flex items-center justify-between text-[11px] font-mono text-muted">
              <span>Stack: Next.js 14 · TypeScript · PostgreSQL</span>
              <span className="text-foreground font-semibold">100% Sovereign Code</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
