"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Database } from "lucide-react";
import AmbientVideo from "@/components/videos/AmbientVideo";

interface ERPShowcaseProps {
  onOpenContact: (service?: string) => void;
}

export default function ERPShowcase({ onOpenContact }: ERPShowcaseProps) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  const erpModules = [
    {
      id: "finance",
      name: "Finance & Ledgers",
      color: "#4169F5", // Electric Blue
      x: 100,
      y: 60,
      summary:
        "Consolidate accounting across business entities, automate routine reconciliations, and maintain accurate financial control with unified general ledger postings.",
      capabilities: [
        "Multi-entity general ledger & automated currency revaluations",
        "Automated bank feed settlement & reconciliation rules",
        "Financial reporting (P&L, balance sheets, cashflow)",
        "Statutory GST/VAT compliance & export-ready schedules",
      ],
      scope: "Core Accounting Foundation",
      modulePill: "General Ledger",
    },
    {
      id: "inventory",
      name: "Inventory & Warehouses",
      color: "#39B8A7", // Teal
      x: 300,
      y: 60,
      summary:
        "Gain precise inventory visibility across warehouses, transit hubs, and regional stores to eliminate stockouts and reduce tied-up working capital.",
      capabilities: [
        "Multi-location stock visibility & inter-warehouse transfers",
        "Automated reorder point calculations triggering draft POs",
        "Batch, serial number, and expiration date tracking",
        "Barcode scanner cycle counts & variance reconciliation",
      ],
      scope: "Supply Chain & Storage",
      modulePill: "Inventory Control",
    },
    {
      id: "crm",
      name: "CRM & Sales Operations",
      color: "#A99BFA", // Lavender
      x: 350,
      y: 190,
      summary:
        "Connect customer quotations, custom tier pricing, and contract terms directly to warehouse inventory reservation and automated invoicing.",
      capabilities: [
        "Custom quotation workflows with margin guardrails",
        "Contract-specific tier pricing & trade credit rules",
        "Instant conversion from signed quote to sales order to invoice",
        "Customer purchasing history & live account balance",
      ],
      scope: "Commercial Operations",
      modulePill: "Sales Pipeline",
    },
    {
      id: "procurement",
      name: "Procurement & Sourcing",
      color: "#F2B45F", // Amber
      x: 300,
      y: 320,
      summary:
        "Streamline purchasing of goods and services, manage vendor relationships, and prevent overbilling with automated 3-way matching approval matrices.",
      capabilities: [
        "Purchase request approval matrices with delegation rules",
        "Automated 3-way matching (PO, receiving slip, vendor invoice)",
        "Vendor scorecards, pricing history & contract agreement terms",
        "Automated recurring purchase order generation",
      ],
      scope: "Sourcing & Accounts Payable",
      modulePill: "Purchase Orders",
    },
    {
      id: "hr",
      name: "HR, Payroll & Attendance",
      color: "#F18D83", // Coral
      x: 100,
      y: 320,
      summary:
        "Coordinate employee records, attendance, salary structures, and statutory filings tied natively to the general ledger salary journal.",
      capabilities: [
        "Biometric device attendance sync & shift scheduling",
        "Multi-tier salary structure & payroll calculation",
        "Statutory provident fund, tax withholdings & pay slip dispatch",
        "Automated payroll expense booking to general ledger",
      ],
      scope: "Workforce & Compliance",
      modulePill: "Payroll Journal",
    },
    {
      id: "operations",
      name: "Production & Work Orders",
      color: "#6366F1", // Indigo
      x: 50,
      y: 190,
      summary:
        "Coordinate multi-level bill of materials (BOM), work orders, and shop-floor scheduling with live tracking of machine capacity and material consumption.",
      capabilities: [
        "Multi-level Bill of Materials (BOM) & cost rollups",
        "Workstation routing, scheduling & job card management",
        "Raw material reservation and finished goods valuation",
        "Scrap rate tracking and manufacturing variance reporting",
      ],
      scope: "Manufacturing & Fulfillment",
      modulePill: "Shop Floor Routing",
    },
  ];

  const current = erpModules[activeModuleIndex];

  return (
    <section id="erp-showcase" className="py-20 md:py-24 bg-[#0B1221] text-white relative overflow-hidden border-y border-[#1C2538]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(45rem 32rem at 18% 20%, rgba(37, 99, 235, 0.14), transparent 70%), radial-gradient(38rem 30rem at 85% 80%, rgba(16, 185, 129, 0.1), transparent 70%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-blue-300/80 mb-4">
            Connected Business Operations
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] font-display mb-6 leading-[1.06]">
            One business.
            <br />
            <span className="text-[#60A5FA]">Connected systems.</span>
          </h2>
          <p className="text-base sm:text-[17px] text-[#94A3B8] leading-relaxed">
            When accounting, sales, inventory, and procurement operate in isolated silos, operations slow down and errors multiply. We implement and customize ERP architectures that unite your essential business functions into one dependable source of truth.
          </p>
        </div>

        {/* Central ERP Hub & Interactive Visual Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Left Column: Central ERP Hub Diagram (7 cols) */}
          <div className="lg:col-span-7 bg-[#0E1726] rounded-2xl border border-white/10 p-6 sm:p-8 shadow-xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono">
              <span className="text-white/80 font-bold uppercase tracking-wider flex items-center">
                <Database className="w-3.5 h-3.5 mr-2 text-vipani-blue" />
                Operational Systems Diagram
              </span>
              <span className="text-[#8C90A0] hidden sm:inline">
                Click any module to trace connections
              </span>
            </div>

            {/* SVG Hub Diagram Container */}
            <div className="relative w-full aspect-[4/3] max-h-[380px] my-4 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 400 380" fill="none">
                {/* Connecting Lines from Central Hub (200, 190) to Satellite Modules */}
                {erpModules.map((mod, i) => {
                  const isSelected = activeModuleIndex === i;
                  return (
                    <line
                      key={mod.id}
                      x1="200"
                      y1="190"
                      x2={mod.x}
                      y2={mod.y}
                      stroke={isSelected ? mod.color : "#2A364F"}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      strokeDasharray={isSelected ? "4 4" : "none"}
                    />
                  );
                })}

                {/* Central ERP Core Hub Node */}
                <circle cx="200" cy="190" r="40" fill="#14233B" stroke="#4169F5" strokeWidth="2" />
                <circle cx="200" cy="190" r="14" fill="#4169F5" />
                <text x="200" y="194" textAnchor="middle" className="text-[10px] font-mono fill-white font-bold tracking-wider">
                  ERP
                </text>
                <text x="200" y="246" textAnchor="middle" className="text-[9px] font-mono fill-[#A0A8BA] font-medium">
                  GENERAL LEDGER HUB
                </text>

                {/* 6 Satellite Module Nodes */}
                {erpModules.map((mod, i) => {
                  const isSelected = activeModuleIndex === i;
                  return (
                    <g
                      key={mod.id}
                      className="cursor-pointer transition-transform hover:scale-105"
                      onClick={() => setActiveModuleIndex(i)}
                    >
                      {/* Node Pill */}
                      <rect
                        x={mod.x - 48}
                        y={mod.y - 18}
                        width="96"
                        height="36"
                        rx="8"
                        fill={isSelected ? "#1C2B45" : "#121C2D"}
                        stroke={isSelected ? mod.color : "#2E3E5B"}
                        strokeWidth={isSelected ? "2" : "1"}
                      />
                      <circle
                        cx={mod.x - 34}
                        cy={mod.y}
                        r="4"
                        fill={isSelected ? mod.color : "#60708D"}
                      />
                      <text
                        x={mod.x + 4}
                        y={mod.y + 4}
                        textAnchor="middle"
                        className={`text-[9px] font-mono font-bold ${isSelected ? "fill-white" : "fill-[#A0A8BA]"}`}
                      >
                        {mod.name.split(" ")[0].toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Module selection buttons below diagram */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-3 border-t border-white/10">
              {erpModules.map((mod, i) => {
                const isSelected = activeModuleIndex === i;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setActiveModuleIndex(i)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-mono uppercase tracking-wider text-center transition-all ${
                      isSelected
                        ? "bg-white/15 text-white font-bold border"
                        : "bg-white/5 text-[#8C90A0] hover:text-white"
                    }`}
                    style={{ borderColor: isSelected ? mod.color : "transparent" }}
                  >
                    {mod.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Module Details & Schematic (5 cols) */}
          <div className="lg:col-span-5 bg-[#0E1726] rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <span
                  className="text-xs font-mono uppercase tracking-wider font-bold px-2.5 py-0.5 rounded"
                  style={{ backgroundColor: `${current.color}25`, color: current.color }}
                >
                  {current.scope}
                </span>
                <span className="text-xs font-mono text-[#8C90A0]">
                  0{activeModuleIndex + 1} / 06
                </span>
              </div>

              <h3 className="text-2xl font-bold font-display text-white mb-2">
                {current.name}
              </h3>

              <p className="text-xs sm:text-sm text-[#A0A8BA] leading-relaxed mb-6">
                {current.summary}
              </p>

              {/* Autoplay Ambient Live Software Viewport */}
              <div className="mb-6">
                <AmbientVideo
                  title={`${current.name} Schematic View`}
                  type="erp"
                  aspectRatio="aspect-[16/9]"
                  badge={current.modulePill}
                />
              </div>

              {/* Capabilities Checklist */}
              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-mono uppercase tracking-wider text-white/70 font-semibold">
                  Module Capabilities:
                </div>
                {current.capabilities.map((cap) => (
                  <div key={cap} className="flex items-start text-xs text-[#D5D7DF] space-x-2">
                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: current.color }} />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-[#8C90A0] font-mono">
                Sovereign Code & DB Ownership
              </span>
              <button
                type="button"
                onClick={() => onOpenContact(`ERP Focus: ${current.name}`)}
                className="inline-flex items-center text-xs font-mono font-semibold text-white hover:text-vipani-blue transition-colors"
              >
                <span>Discuss {current.name.split(" ")[0]}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
