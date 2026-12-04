"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { glossaryTerms } from "@/data/resources";
import { Search, BookOpen } from "lucide-react";

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTerms = glossaryTerms.filter((item) => {
    return (
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.businessApplication.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted flex items-center space-x-2">
              <Link href="/resources" className="hover:text-foreground">Resources</Link>
              <span>/</span>
              <span className="text-brand-600 font-semibold">Glossary</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Business technology glossary.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Clear, practical explanations of key enterprise technology, ERP, cloud, and software architecture concepts explained in simple business language.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search terms (e.g. ERP, Webhook, BOM, API)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white text-xs font-mono focus:outline-none focus:border-foreground"
            />
            <Search className="w-4 h-4 text-muted absolute left-3 top-3" />
          </div>

          {/* Glossary Terms List */}
          <div className="divide-y divide-border">
            {filteredTerms.map((term) => (
              <div key={term.term} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-brand-600 block">
                    {term.category}
                  </span>
                  <h2 className="text-xl font-bold text-foreground font-display">
                    {term.term}
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <p className="text-sm text-foreground/90 leading-relaxed font-medium">
                    {term.definition}
                  </p>
                  <div className="p-4 bg-[#F7F8FA] rounded-xl border border-border text-xs text-muted leading-relaxed">
                    <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-1">
                      Business Context & Practical Value:
                    </span>
                    {term.businessApplication}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredTerms.length === 0 && (
            <div className="py-12 text-center text-xs font-mono text-muted">
              No terms found matching "{searchTerm}".
            </div>
          )}

        </div>
      </div>

      <Footer />
    </main>
  );
}
