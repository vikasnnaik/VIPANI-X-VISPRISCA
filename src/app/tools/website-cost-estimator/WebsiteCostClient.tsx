"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Check, Clock, DollarSign, Layers, ArrowRight, RefreshCw } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function WebsiteCostEstimatorPage() {
  const [pageCount, setPageCount] = useState<number>(10);
  const [cmsType, setCmsType] = useState<"none" | "headless" | "custom">("headless");
  const [designLevel, setDesignLevel] = useState<"standard" | "bespoke" | "editorial">("bespoke");
  const [hasAuth, setHasAuth] = useState<boolean>(false);
  const [hasEcommerce, setHasEcommerce] = useState<boolean>(false);
  const [hasMultilingual, setHasMultilingual] = useState<boolean>(false);
  const [hasApiIntegration, setHasApiIntegration] = useState<boolean>(false);
  const [hasSeoMigration, setHasSeoMigration] = useState<boolean>(true);
  const [hasAnimations, setHasAnimations] = useState<boolean>(true);

  // Calculation logic
  const estimate = useMemo(() => {
    let basePrice = 2800; // Base baseline for modern Next.js setup
    let weeksMin = 2;
    let weeksMax = 4;

    // Pages calculation: $150 per page above 5
    const additionalPages = Math.max(0, pageCount - 5);
    basePrice += additionalPages * 140;
    if (pageCount > 15) {
      weeksMin += 1;
      weeksMax += 2;
    }

    // CMS type
    if (cmsType === "headless") {
      basePrice += 1200;
      weeksMin += 1;
      weeksMax += 1;
    } else if (cmsType === "custom") {
      basePrice += 2400;
      weeksMin += 2;
      weeksMax += 3;
    }

    // Design fidelity
    if (designLevel === "bespoke") {
      basePrice += 800;
    } else if (designLevel === "editorial") {
      basePrice += 1600;
      weeksMax += 1;
    }

    // Features
    if (hasAuth) {
      basePrice += 1800;
      weeksMin += 1;
      weeksMax += 2;
    }
    if (hasEcommerce) {
      basePrice += 2200;
      weeksMin += 2;
      weeksMax += 2;
    }
    if (hasMultilingual) {
      basePrice += 900;
      weeksMax += 1;
    }
    if (hasApiIntegration) {
      basePrice += 1400;
      weeksMin += 1;
      weeksMax += 1;
    }
    if (hasSeoMigration) {
      basePrice += 650;
    }
    if (hasAnimations) {
      basePrice += 750;
    }

    const minPrice = Math.round(basePrice * 0.95);
    const maxPrice = Math.round(basePrice * 1.15);

    return {
      minPrice,
      maxPrice,
      weeksMin,
      weeksMax,
    };
  }, [
    pageCount,
    cmsType,
    designLevel,
    hasAuth,
    hasEcommerce,
    hasMultilingual,
    hasApiIntegration,
    hasSeoMigration,
    hasAnimations,
  ]);

  const handleReset = () => {
    setPageCount(10);
    setCmsType("headless");
    setDesignLevel("bespoke");
    setHasAuth(false);
    setHasEcommerce(false);
    setHasMultilingual(false);
    setHasApiIntegration(false);
    setHasSeoMigration(true);
    setHasAnimations(true);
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
              Transparent Engineering Scoping
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-4">
              Website Cost & Timeline Estimator
            </h1>
            <p className="text-base text-secondary leading-relaxed">
              Configure your functional requirements to calculate realistic engineering costs, delivery milestones, and infrastructure implications for modern Next.js business web platforms.
            </p>
          </div>
        </section>

        {/* Calculator Main Layout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Configuration Inputs (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. Page Volume */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-bold text-foreground font-display">
                    1. Page Architecture & Volume
                  </label>
                  <span className="text-sm font-mono font-bold text-accent px-2.5 py-0.5 rounded bg-accent/10">
                    {pageCount} Unique Pages
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="40"
                  step="1"
                  value={pageCount}
                  onChange={(e) => setPageCount(parseInt(e.target.value))}
                  className="w-full accent-accent h-2 bg-[#E7E8EB] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-muted mt-2">
                  <span>3 pages (Landing)</span>
                  <span>10 pages (Corporate)</span>
                  <span>25+ pages (Extensive Catalog)</span>
                </div>
              </div>

              {/* 2. Content Management System */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <label className="block text-sm font-bold text-foreground font-display mb-4">
                  2. Content Management System (CMS)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setCmsType("none")}
                    className={`p-3.5 rounded-lg border text-left transition-all text-xs ${
                      cmsType === "none"
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-muted bg-white"
                    }`}
                  >
                    <div className="font-bold text-foreground mb-1">Code-Managed</div>
                    <p className="text-muted text-[11px]">Static content updated directly by developers via Git.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCmsType("headless")}
                    className={`p-3.5 rounded-lg border text-left transition-all text-xs ${
                      cmsType === "headless"
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-muted bg-white"
                    }`}
                  >
                    <div className="font-bold text-foreground mb-1">Headless CMS (Recommended)</div>
                    <p className="text-muted text-[11px]">Sanity, Strapi, or Payload with structured editorial control.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCmsType("custom")}
                    className={`p-3.5 rounded-lg border text-left transition-all text-xs ${
                      cmsType === "custom"
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-muted bg-white"
                    }`}
                  >
                    <div className="font-bold text-foreground mb-1">Custom Portal / DB</div>
                    <p className="text-muted text-[11px]">Tailored SQL back-office with specialized data tables.</p>
                  </button>
                </div>
              </div>

              {/* 3. Design Fidelity */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <label className="block text-sm font-bold text-foreground font-display mb-4">
                  3. Creative Direction & Design Fidelity
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setDesignLevel("standard")}
                    className={`p-3.5 rounded-lg border text-left transition-all text-xs ${
                      designLevel === "standard"
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-muted bg-white"
                    }`}
                  >
                    <div className="font-bold text-foreground mb-1">Clean Minimalist</div>
                    <p className="text-muted text-[11px]">Straightforward layouts using component design systems.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDesignLevel("bespoke")}
                    className={`p-3.5 rounded-lg border text-left transition-all text-xs ${
                      designLevel === "bespoke"
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-muted bg-white"
                    }`}
                  >
                    <div className="font-bold text-foreground mb-1">Bespoke Corporate</div>
                    <p className="text-muted text-[11px]">Custom asymmetric grids, subtle brand-aligned accents.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDesignLevel("editorial")}
                    className={`p-3.5 rounded-lg border text-left transition-all text-xs ${
                      designLevel === "editorial"
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-muted bg-white"
                    }`}
                  >
                    <div className="font-bold text-foreground mb-1">High-End Editorial</div>
                    <p className="text-muted text-[11px]">Signature typography, interactive 3D/canvas visualizations.</p>
                  </button>
                </div>
              </div>

              {/* 4. Specialized Functional Modules */}
              <div className="border border-border rounded-xl p-6 bg-card shadow-sm">
                <label className="block text-sm font-bold text-foreground font-display mb-4">
                  4. Functional Add-ons & Integrations
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-border bg-white cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                    <input
                      type="checkbox"
                      checked={hasAuth}
                      onChange={(e) => setHasAuth(e.target.checked)}
                      className="mt-0.5 accent-accent w-4 h-4 rounded"
                    />
                    <div>
                      <div className="text-xs font-bold text-foreground">User Authentication & Portal</div>
                      <p className="text-[11px] text-muted">Client login, profile management, and gated access.</p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-border bg-white cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                    <input
                      type="checkbox"
                      checked={hasEcommerce}
                      onChange={(e) => setHasEcommerce(e.target.checked)}
                      className="mt-0.5 accent-accent w-4 h-4 rounded"
                    />
                    <div>
                      <div className="text-xs font-bold text-foreground">E-commerce & Payments</div>
                      <p className="text-[11px] text-muted">Stripe integration, cart, checkout, and inventory sync.</p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-border bg-white cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                    <input
                      type="checkbox"
                      checked={hasApiIntegration}
                      onChange={(e) => setHasApiIntegration(e.target.checked)}
                      className="mt-0.5 accent-accent w-4 h-4 rounded"
                    />
                    <div>
                      <div className="text-xs font-bold text-foreground">CRM / ERP Webhook Sync</div>
                      <p className="text-[11px] text-muted">Direct lead routing to your ERP, CRM, or ticketing tool.</p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-border bg-white cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                    <input
                      type="checkbox"
                      checked={hasMultilingual}
                      onChange={(e) => setHasMultilingual(e.target.checked)}
                      className="mt-0.5 accent-accent w-4 h-4 rounded"
                    />
                    <div>
                      <div className="text-xs font-bold text-foreground">Multi-Language (i18n)</div>
                      <p className="text-[11px] text-muted">Localized routes, translation dictionaries, and RTL.</p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-border bg-white cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                    <input
                      type="checkbox"
                      checked={hasSeoMigration}
                      onChange={(e) => setHasSeoMigration(e.target.checked)}
                      className="mt-0.5 accent-accent w-4 h-4 rounded"
                    />
                    <div>
                      <div className="text-xs font-bold text-foreground">SEO Migration & 301 Map</div>
                      <p className="text-[11px] text-muted">Safeguard legacy organic rankings and map old URLs.</p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-border bg-white cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                    <input
                      type="checkbox"
                      checked={hasAnimations}
                      onChange={(e) => setHasAnimations(e.target.checked)}
                      className="mt-0.5 accent-accent w-4 h-4 rounded"
                    />
                    <div>
                      <div className="text-xs font-bold text-foreground">Micro-Interactions</div>
                      <p className="text-[11px] text-muted">Subtle framer-motion UI transitions and loading states.</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Live Calculation Output Card (5 cols sticky) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="border border-border rounded-xl p-6 sm:p-8 bg-[#101114] text-white shadow-lg">
                <div className="flex items-center justify-between pb-6 border-b border-[#2E313A] mb-6">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold block">
                      Estimated Investment
                    </span>
                    <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display mt-1">
                      ${estimate.minPrice.toLocaleString()} – ${estimate.maxPrice.toLocaleString()}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    title="Reset to defaults"
                    className="p-2 rounded-lg border border-[#2E313A] text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400 flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-2 text-accent" />
                      Target Timeline:
                    </span>
                    <span className="text-white font-semibold">
                      {estimate.weeksMin} to {estimate.weeksMax} Weeks
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400 flex items-center">
                      <Layers className="w-3.5 h-3.5 mr-2 text-accent" />
                      Frontend Engine:
                    </span>
                    <span className="text-white">Next.js 14 App Router + Tailwind</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400 flex items-center">
                      <Check className="w-3.5 h-3.5 mr-2 text-accent" />
                      Code Ownership:
                    </span>
                    <span className="text-white">100% Owned IP (Git Repository)</span>
                  </div>
                </div>

                {/* Scope Snapshot */}
                <div className="border-t border-[#2E313A] pt-4 mb-8 text-xs space-y-1.5 text-gray-400">
                  <div className="font-mono text-white text-[11px] uppercase tracking-wider mb-2">
                    Scope Inclusions:
                  </div>
                  <div>• {pageCount} responsive responsive pages optimized for sub-second LCP</div>
                  <div>• CMS Architecture: {cmsType.toUpperCase()}</div>
                  <div>• {hasAuth ? "✓ Customer Portal / Login Included" : "○ No Portal Module"}</div>
                  <div>• {hasEcommerce ? "✓ E-commerce & Checkout Included" : "○ No E-commerce"}</div>
                  <div>• {hasApiIntegration ? "✓ ERP/CRM Webhook Sync Included" : "○ Direct Email Forms"}</div>
                </div>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center py-3 px-4 rounded-lg bg-accent text-white text-xs font-mono uppercase tracking-wider hover:bg-accent-hover transition-colors font-semibold"
                >
                  Schedule Scope Review with Vipani
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Link>
                <p className="text-[11px] text-gray-400 text-center mt-3">
                  Fixed-price quotation provided after technical discovery.
                </p>
              </div>

              {/* Explanatory note */}
              <div className="border border-border rounded-xl p-5 bg-[#F7F8FA] text-xs text-secondary leading-relaxed">
                <strong className="text-foreground">Why this estimate is accurate:</strong> Vipani builds using composable, modular Next.js components rather than bloated visual site builders. This ensures predictable delivery cycles and prevents budget overruns.
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
