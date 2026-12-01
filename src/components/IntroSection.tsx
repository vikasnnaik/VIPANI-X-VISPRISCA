"use client";

import React from "react";
import Reveal from "@/components/ui/Reveal";

export default function IntroSection() {
  const pillars = [
    {
      num: "01",
      accent: "#2563EB",
      title: "Simplify daily operations",
      description:
        "Replace fragile spreadsheets and manual workarounds with structured software engineered around how your team actually operates.",
      visual: (
        <svg viewBox="0 0 180 44" className="w-40 h-11 mb-4" fill="none">
          <rect x="2" y="14" width="28" height="16" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeOpacity="0.4" />
          <rect x="44" y="14" width="28" height="16" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeOpacity="0.65" />
          <rect x="86" y="14" width="28" height="16" rx="4" fill="#2563EB" />
          <line x1="30" y1="22" x2="44" y2="22" stroke="#2563EB" strokeWidth="1.5" />
          <line x1="72" y1="22" x2="86" y2="22" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="144" cy="22" r="10" stroke="#2563EB" strokeOpacity="0.25" strokeWidth="1.5" />
          <circle cx="144" cy="22" r="4" fill="#2563EB" />
        </svg>
      ),
    },
    {
      num: "02",
      accent: "#10B981",
      title: "Connect core systems",
      description:
        "Synchronize inventory, customer orders, procurement, and accounting ledgers automatically so leadership sees one verified picture.",
      visual: (
        <svg viewBox="0 0 180 44" className="w-40 h-11 mb-4" fill="none">
          <circle cx="24" cy="22" r="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="78" cy="22" r="13" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="78" cy="22" r="4" fill="#10B981" />
          <circle cx="132" cy="22" r="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <path d="M34 22 H65 M91 22 H122" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      ),
    },
    {
      num: "03",
      accent: "#7C3AED",
      title: "Scale without platform lock-in",
      description:
        "Own clean codebases, modern web flagships, and relational databases built to adapt smoothly as order volume and headcount expand.",
      visual: (
        <svg viewBox="0 0 180 44" className="w-40 h-11 mb-4" fill="none">
          <rect x="6" y="24" width="24" height="14" rx="3" fill="#F5F3FF" stroke="#7C3AED" strokeOpacity="0.4" />
          <rect x="38" y="16" width="24" height="22" rx="3" fill="#EDE9FE" stroke="#7C3AED" strokeOpacity="0.65" />
          <rect x="70" y="8" width="24" height="30" rx="3" fill="#7C3AED" fillOpacity="0.85" />
          <path d="M108 32 L126 20 L144 12" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
          <circle cx="144" cy="12" r="3.5" fill="#7C3AED" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Asymmetric Editorial Top Statement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                The Vipani Approach
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-[-0.03em] text-foreground font-display leading-[1.08]">
                Technology should make business{" "}
                <span className="text-gradient-blue">simpler.</span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
                Growing organizations rarely suffer from a lack of software—they suffer from tools that fail to communicate. Spreadsheets multiply to bridge the gaps, manual re-entry consumes hours, and leadership lacks real operational visibility. We engineer unified systems tailored to how your business actually works.
              </p>
            </div>
          </div>

          {/* 3 Clean Editorial Columns with Architectural Visuals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pt-12 border-t border-border">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="space-y-2.5">
                {pillar.visual}
                <div
                  className="text-xs font-mono font-semibold tracking-wider"
                  style={{ color: pillar.accent }}
                >
                  {pillar.num}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-foreground font-display">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#525560] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
