"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Clock, DollarSign, ArrowRight, ShieldCheck, CheckCircle2, RefreshCw } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AutomationRoiCalculatorPage() {
  const [teamSize, setTeamSize] = useState<number>(5);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(8);
  const [hourlyRate, setHourlyRate] = useState<number>(35);
  const [automationRate, setAutomationRate] = useState<number>(75);

  const calculations = useMemo(() => {
    const weeklyHoursTotal = teamSize * hoursPerWeek;
    const annualHoursTotal = weeklyHoursTotal * 50; // 50 work weeks
    const annualManualCost = annualHoursTotal * hourlyRate;

    // Automated savings
    const hoursSavedAnnual = Math.round(annualHoursTotal * (automationRate / 100));
    const annualSavings = Math.round(annualManualCost * (automationRate / 100));

    // Typical automation implementation cost range for this scale
    const implementationCost = Math.max(3500, Math.min(18000, Math.round(annualSavings * 0.22)));
    const paybackMonths = Number(((implementationCost / annualSavings) * 12).toFixed(1));

    return {
      annualHoursTotal,
      annualManualCost,
      hoursSavedAnnual,
      annualSavings,
      implementationCost,
      paybackMonths,
    };
  }, [teamSize, hoursPerWeek, hourlyRate, automationRate]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <Link
            href="/tools"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-muted hover:text-accent mb-6 group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Tools
          </Link>

          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              Financial Feasibility Calculator
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-4">
              Business Process Automation ROI Calculator
            </h1>
            <p className="text-base text-secondary leading-relaxed">
              Calculate how many thousands of dollars and work hours your business loses each year to manual data re-keying, document copying, and cross-system reconciliation.
            </p>
          </div>
        </section>

        {/* Calculator Main Layout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Input Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. Team Size */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-foreground font-display">
                    1. Affected Employees / Staff Size
                  </label>
                  <span className="text-sm font-mono font-bold text-accent px-2.5 py-0.5 rounded bg-accent/10">
                    {teamSize} People
                  </span>
                </div>
                <p className="text-xs text-muted mb-4">
                  Employees who regularly enter orders, copy spreadsheet data, or prepare invoices.
                </p>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value))}
                  className="w-full accent-accent h-2 bg-[#E7E8EB] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-muted mt-2">
                  <span>1 person</span>
                  <span>10 people</span>
                  <span>40+ staff</span>
                </div>
              </div>

              {/* 2. Manual Hours per Week */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-foreground font-display">
                    2. Repetitive Hours per Employee / Week
                  </label>
                  <span className="text-sm font-mono font-bold text-accent px-2.5 py-0.5 rounded bg-accent/10">
                    {hoursPerWeek} hrs/week
                  </span>
                </div>
                <p className="text-xs text-muted mb-4">
                  Time spent on manual entry, email attachments, PDF data copying, and status checks.
                </p>
                <input
                  type="range"
                  min="2"
                  max="25"
                  step="1"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                  className="w-full accent-accent h-2 bg-[#E7E8EB] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-muted mt-2">
                  <span>2 hrs (Occasional)</span>
                  <span>10 hrs (Substantial)</span>
                  <span>25 hrs (Full-time data entry)</span>
                </div>
              </div>

              {/* 3. Average Fully-Loaded Hourly Rate */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-foreground font-display">
                    3. Fully-Loaded Hourly Payroll Rate
                  </label>
                  <span className="text-sm font-mono font-bold text-accent px-2.5 py-0.5 rounded bg-accent/10">
                    ${hourlyRate} / hr
                  </span>
                </div>
                <p className="text-xs text-muted mb-4">
                  Hourly compensation including benefits, taxes, and operational overhead.
                </p>
                <input
                  type="range"
                  min="18"
                  max="120"
                  step="2"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                  className="w-full accent-accent h-2 bg-[#E7E8EB] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-muted mt-2">
                  <span>$18/hr</span>
                  <span>$45/hr</span>
                  <span>$120/hr</span>
                </div>
              </div>

              {/* 4. Target Automation Efficiency */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <label className="block text-sm font-bold text-foreground font-display mb-3">
                  4. Feasible Automation Coverage Target
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[50, 75, 90].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setAutomationRate(rate)}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        automationRate === rate
                          ? "border-accent bg-accent/5 ring-1 ring-accent"
                          : "border-border hover:border-muted bg-white"
                      }`}
                    >
                      <div className="text-base font-bold text-foreground font-mono">{rate}%</div>
                      <div className="text-[11px] text-muted">
                        {rate === 50 ? "Conservative" : rate === 75 ? "Balanced" : "Aggressive"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Financial Output Card (5 cols sticky) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="border border-border rounded-xl p-6 sm:p-8 bg-[#101114] text-white shadow-lg">
                <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold block mb-1">
                  Estimated Annual Capital Saved
                </span>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display mb-6">
                  ${calculations.annualSavings.toLocaleString()} <span className="text-sm font-mono text-gray-400 font-normal">/ yr</span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-[#2E313A]">
                    <span className="text-gray-400">Total Hours Saved Per Year:</span>
                    <span className="text-white font-bold">{calculations.hoursSavedAnnual.toLocaleString()} hours</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-[#2E313A]">
                    <span className="text-gray-400">Estimated Project Payback:</span>
                    <span className="text-accent font-bold">~{calculations.paybackMonths} Months</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-[#2E313A]">
                    <span className="text-gray-400">Current Manual Waste:</span>
                    <span className="text-red-400">${calculations.annualManualCost.toLocaleString()} / yr</span>
                  </div>
                </div>

                <div className="bg-white/5 p-4 rounded-lg mb-8 text-xs text-gray-300 space-y-2">
                  <div className="text-white font-mono uppercase text-[11px] tracking-wider font-semibold">
                    Prime Automation Targets:
                  </div>
                  <div>• Automated purchase order & invoice matching</div>
                  <div>• Real-time inventory sync between shop & warehouse</div>
                  <div>• Automated customer onboarding & contract dispatch</div>
                </div>

                <Link
                  href="/services/ai-automation"
                  className="w-full inline-flex items-center justify-center py-3 px-4 rounded-lg bg-accent text-white text-xs font-mono uppercase tracking-wider hover:bg-accent-hover transition-colors font-semibold"
                >
                  Explore Automation Engineering
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Link>
              </div>

              <div className="border border-border rounded-xl p-5 bg-[#F7F8FA] text-xs text-secondary leading-relaxed">
                <strong className="text-foreground">Human in the loop:</strong> Vipani designs automated workflows with built-in exceptions routing and alert queues, ensuring team members retain full oversight while eliminating data entry drudgery.
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
