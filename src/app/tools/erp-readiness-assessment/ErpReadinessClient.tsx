"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight, RefreshCw, BarChart3 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface Question {
  id: string;
  category: string;
  title: string;
  options: {
    label: string;
    points: number;
    description: string;
  }[];
}

const auditQuestions: Question[] = [
  {
    id: "q1",
    category: "Financial Architecture",
    title: "1. State of Chart of Accounts (COA) & General Ledger",
    options: [
      {
        label: "Informal or Fragmented",
        points: 0,
        description: "Ad-hoc categories in spreadsheets; accountants frequently manually reclassify expenses at year-end.",
      },
      {
        label: "Standardized but Needs Pruning",
        points: 2,
        description: "Clean general ledger in QuickBooks/Xero, but contains legacy dormant accounts and duplicate vendors.",
      },
      {
        label: "Codified & Multi-Entity Ready",
        points: 4,
        description: "Strict numbering schema, established cost centers, and validated closing procedures.",
      },
    ],
  },
  {
    id: "q2",
    category: "Master Data Hygiene",
    title: "2. Item Master & Inventory SKU Codification",
    options: [
      {
        label: "Spreadsheets & Free-text Descriptions",
        points: 0,
        description: "Different staff use different naming conventions; no unique serialized or codified SKU system.",
      },
      {
        label: "Partial Codification",
        points: 2,
        description: "SKUs exist for core products, but raw materials, variants, and bundles lack consistent attributes.",
      },
      {
        label: "Rigorous Central Catalog",
        points: 4,
        description: "Every item has codified units of measure, barcode/SKU, re-order levels, and bill of materials.",
      },
    ],
  },
  {
    id: "q3",
    category: "Operational Governance",
    title: "3. Process Documentation (Standard Operating Procedures)",
    options: [
      {
        label: "Tribal Knowledge",
        points: 0,
        description: "Processes live primarily in the heads of senior employees; minimal written documentation.",
      },
      {
        label: "Basic Checklists Exist",
        points: 2,
        description: "Order entry and invoicing flows are documented, but edge cases and approvals are undocumented.",
      },
      {
        label: "Documented Workflows",
        points: 4,
        description: "Clear process maps exist showing input triggers, validation checks, and role accountability.",
      },
    ],
  },
  {
    id: "q4",
    category: "Executive Sponsorship",
    title: "4. Dedicated Internal Project Champion",
    options: [
      {
        label: "No Dedicated Lead",
        points: 0,
        description: "The project will be managed as an 'after-hours' side task by busy department managers.",
      },
      {
        label: "Partially Allocated Lead",
        points: 2,
        description: "A capable manager has been assigned ~20% of their weekly capacity to coordinate requirements.",
      },
      {
        label: "Empowered Sponsor & Project Lead",
        points: 4,
        description: "A designated operational lead has executive backing and allocated time to review test cycles.",
      },
    ],
  },
  {
    id: "q5",
    category: "Historical Data Quality",
    title: "5. Customer, Supplier & Pricing Cleanliness",
    options: [
      {
        label: "Messy & Redundant",
        points: 0,
        description: "Multiple duplicate entries per client, outdated contact info, inconsistent custom discount rates.",
      },
      {
        label: "Recently Cleansed",
        points: 2,
        description: "Core 80% of active accounts are verified; dormant legacy accounts need to be filtered out.",
      },
      {
        label: "Sanitized & Validated",
        points: 4,
        description: "Verified tax IDs, formal credit terms, clean billing addresses, and structured price lists.",
      },
    ],
  },
  {
    id: "q6",
    category: "Implementation Phasing",
    title: "6. Rollout Phasing & Scope Strategy",
    options: [
      {
        label: "Big-Bang All-at-Once",
        points: 0,
        description: "Attempting to switch CRM, Inventory, Manufacturing, HR, and Accounting simultaneously in one weekend.",
      },
      {
        label: "Modular 2-Phase Approach",
        points: 2,
        description: "Core accounting and inventory first, followed by manufacturing and custom portals in phase two.",
      },
      {
        label: "Disciplined Phased Roadmap",
        points: 4,
        description: "Pilot testing on single product line or warehouse location before full enterprise cutover.",
      },
    ],
  },
];

export default function ErpReadinessAssessmentPage() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelect = (questionId: string, points: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: points }));
  };

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === auditQuestions.length;

  const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);
  const maxScore = auditQuestions.length * 4;
  const scorePercent = Math.round((totalScore / maxScore) * 100);

  const getReadinessLevel = () => {
    if (scorePercent >= 80) {
      return {
        level: "High Readiness",
        color: "text-green-600 bg-green-50 border-green-200",
        summary:
          "Your operational foundation is remarkably strong. Data models and leadership sponsorship indicate high probability of a smooth, on-budget ERP deployment.",
        recommendation:
          "Focus directly on process mapping and technical sandbox configuration. You are ready for formal RFP and sprint scheduling.",
      };
    } else if (scorePercent >= 50) {
      return {
        level: "Moderate Readiness (Prerequisite Cleanup Required)",
        color: "text-amber-600 bg-amber-50 border-amber-200",
        summary:
          "Your business has good core fundamentals, but gaps in data cleaning or process documentation could cause scope creep if not addressed in advance.",
        recommendation:
          "Conduct a 2-week Master Data Scrub (deduping item catalog and suppliers) prior to database import. Do not begin custom coding until SOPs are finalized.",
      };
    } else {
      return {
        level: "High Risk (Operational Preparation Needed)",
        color: "text-red-600 bg-red-50 border-red-200",
        summary:
          "Launching an ERP right now would likely create operational friction because business rules still live in tribal memory rather than codified systems.",
        recommendation:
          "Engage in a preliminary Discovery & Process Architecture phase first. Standardize your Chart of Accounts and SKU catalog before purchasing ERP software.",
      };
    }
  };

  const readiness = getReadinessLevel();

  const handleReset = () => {
    setAnswers({});
  };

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
              Operational Diagnostic Tool
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-4">
              ERP Implementation Readiness Audit
            </h1>
            <p className="text-base text-secondary leading-relaxed">
              Most ERP failures are caused not by software bugs, but by poor data hygiene and missing process governance. Complete this 6-question audit to evaluate your organizational readiness.
            </p>
          </div>
        </section>

        {/* Assessment Questions */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 mb-12">
            {auditQuestions.map((q) => {
              const currentAnswer = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="border border-border rounded-xl p-6 sm:p-8 bg-card shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold">
                      {q.category}
                    </span>
                    {currentAnswer !== undefined && (
                      <span className="text-xs font-mono text-green-600 flex items-center">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Selected
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-foreground font-display mb-4">
                    {q.title}
                  </h3>

                  <div className="space-y-3">
                    {q.options.map((opt, i) => {
                      const selected = currentAnswer === opt.points;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleSelect(q.id, opt.points)}
                          className={`w-full p-4 rounded-lg border text-left transition-all text-xs flex items-start space-x-3 ${
                            selected
                              ? "border-accent bg-accent/5 ring-1 ring-accent"
                              : "border-border hover:border-muted bg-white"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                              selected ? "border-accent bg-accent" : "border-gray-300 bg-white"
                            }`}
                          >
                            {selected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                          </div>
                          <div>
                            <div className="font-bold text-foreground text-sm mb-1">{opt.label}</div>
                            <p className="text-secondary leading-relaxed">{opt.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Results Display */}
          <div className="border border-border rounded-xl p-6 sm:p-8 bg-[#101114] text-white shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#2E313A] mb-6 gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold">
                  Assessment Status
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                  {isComplete ? "Diagnostic Evaluation Complete" : `In Progress: ${answeredCount} of ${auditQuestions.length} Answered`}
                </h3>
              </div>

              {isComplete && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center text-xs font-mono uppercase px-3 py-1.5 rounded border border-[#2E313A] text-gray-400 hover:text-white transition-colors self-start"
                >
                  <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Reset Audit
                </button>
              )}
            </div>

            {isComplete ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 p-4 rounded-lg border border-[#2E313A]">
                    <span className="text-xs font-mono text-gray-400 block mb-1">Maturity Score:</span>
                    <div className="text-3xl font-bold font-mono text-white">
                      {scorePercent}%
                    </div>
                  </div>

                  <div className="bg-white/5 p-4 rounded-lg border border-[#2E313A] sm:col-span-2">
                    <span className="text-xs font-mono text-gray-400 block mb-1">Readiness Classification:</span>
                    <div className="text-base font-bold font-display text-accent">
                      {readiness.level}
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-5 rounded-lg border border-[#2E313A] space-y-3">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
                      Diagnosis:
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {readiness.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2E313A]">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-accent font-semibold mb-1">
                      Recommended Strategic Action:
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {readiness.recommendation}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Link
                    href="/services/erp-solutions"
                    className="inline-flex items-center justify-center py-3 px-6 rounded-lg bg-accent text-white text-xs font-mono uppercase tracking-wider hover:bg-accent-hover transition-colors font-semibold"
                  >
                    View Vipani ERP Implementation Process
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center py-3 px-6 rounded-lg border border-[#2E313A] text-white text-xs font-mono uppercase tracking-wider hover:bg-white/5 transition-colors font-semibold"
                  >
                    Request ERP Discovery Workshop
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-xs text-gray-400">
                Please answer all questions above to calculate your organizational readiness score and receive tailored recommendations.
              </p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
