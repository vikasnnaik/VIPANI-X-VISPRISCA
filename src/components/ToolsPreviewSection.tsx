"use client";

import React from "react";
import Link from "next/link";
import { Calculator, CheckSquare, Layers, TrendingUp } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function ToolsPreviewSection() {
  const tools = [
    {
      title: "Website cost estimator",
      desc: "Model page scope, CMS, and integrations.",
      href: "/tools/website-cost-estimator",
      icon: Calculator,
    },
    {
      title: "Automation ROI calculator",
      desc: "Estimate hours and payroll reclaimed annually.",
      href: "/tools/automation-roi-calculator",
      icon: TrendingUp,
    },
    {
      title: "ERP readiness audit",
      desc: "Score data and process maturity before rollout.",
      href: "/tools/erp-readiness-assessment",
      icon: CheckSquare,
    },
    {
      title: "Scope & pricing guide",
      desc: "Compare structured web & custom engineering tiers.",
      href: "/pricing",
      icon: Layers,
    },
  ];

  return (
    <section className="py-24 md:py-28 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-12">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
              Free tools.{" "}
              <span className="text-gradient-accent">No sign-up.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.title}
                  href={tool.href}
                  className="rounded-2xl bg-[#F2F3F6] hover:bg-[#EAEBF0] p-6 sm:p-7 flex flex-col justify-between min-h-[200px] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white shadow-subtle flex items-center justify-center text-foreground group-hover:text-[#2563EB] transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="pt-8 space-y-1.5">
                    <h3 className="text-base font-bold tracking-tight text-foreground font-display">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-[#525560] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
