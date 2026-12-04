"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { featuresData, featuresCategories } from "@/data/features";
import { ArrowRight, Check, Search } from "lucide-react";

export default function FeaturesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFeatures = featuresData.filter((feat) => {
    const matchesCategory = selectedCategory === "All" || feat.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      feat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feat.explanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feat.businessValue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Capabilities Catalog
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Engineered features for operational scale.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Explore the functional capabilities and architectural components Vipani delivers across enterprise business systems, custom software, digital commerce, and automation.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-border">
            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <input
                type="text"
                placeholder="Search capabilities by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white text-xs font-mono focus:outline-none focus:border-foreground"
              />
              <Search className="w-4 h-4 text-muted absolute left-3 top-3" />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedCategory("All")}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors shrink-0 ${
                  selectedCategory === "All"
                    ? "bg-foreground text-white font-semibold"
                    : "bg-white text-muted hover:text-foreground border border-border"
                }`}
              >
                All Categories ({featuresData.length})
              </button>
              {featuresCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors shrink-0 ${
                    selectedCategory === cat
                      ? "bg-foreground text-white font-semibold"
                      : "bg-white text-muted hover:text-foreground border border-border"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-7 bg-white rounded-2xl border border-border space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-brand-600 font-semibold">{feat.category}</span>
                    <Link
                      href={`/services/${feat.relatedServiceSlug}`}
                      className="text-muted hover:text-foreground"
                    >
                      {feat.relatedServiceName} →
                    </Link>
                  </div>

                  <h3 className="text-xl font-bold text-foreground font-display">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {feat.explanation}
                  </p>

                  <div className="p-3 bg-[#F7F8FA] rounded-xl border border-border text-xs">
                    <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-0.5">
                      Business Value
                    </span>
                    <span className="text-muted">{feat.businessValue}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/80 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase text-muted tracking-wider">Functional Highlights</div>
                  {feat.keyHighlights.map((hl) => (
                    <div key={hl} className="text-xs text-foreground/80 flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredFeatures.length === 0 && (
            <div className="py-16 text-center text-xs font-mono text-muted">
              No capabilities found matching "{searchQuery}". Try selecting another category.
            </div>
          )}

          {/* CTA Banner */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Need a specific feature or custom workflow?
              </h3>
              <p className="text-sm text-[#8C90A0]">
                We configure and develop tailored business logic specifically to match your operational requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-[#101114] font-mono text-xs font-semibold hover:bg-brand-500 hover:text-white transition-colors shrink-0"
            >
              Discuss Your Scope
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
