"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { faqList, FAQItem } from "@/data/resources";
import { HelpCircle, ChevronDown } from "lucide-react";

export default function FAQsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openFaqId, setOpenFaqId] = useState<string | null>("erp-01");

  const categories = [
    "All",
    "ERP",
    "Websites",
    "Software",
    "E-commerce",
    "Automation",
    "IT Support",
    "Pricing",
    "Project Process",
  ];

  const filteredFaqs = faqList.filter((f) => selectedCategory === "All" || f.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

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
              <span className="text-brand-600 font-semibold">FAQs</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Frequently Asked Questions.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Straightforward answers to common questions about ERP implementations, website engineering, custom software ownership, data migration, and project methodologies.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono transition-colors shrink-0 ${
                  selectedCategory === cat
                    ? "bg-foreground text-white font-medium"
                    : "bg-white text-muted hover:text-foreground border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-4 max-w-4xl">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-border overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-6 flex items-center justify-between space-x-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start space-x-3">
                      <HelpCircle className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono uppercase text-brand-600 mb-1 block">
                          Category: {faq.category}
                        </span>
                        <h3 className="text-base font-bold text-foreground font-display">
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-muted transition-transform shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-muted leading-relaxed pl-14 border-t border-border/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Have an unanswered question? */}
          <div className="p-8 bg-[#F7F8FA] rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-4xl">
            <div>
              <h3 className="text-lg font-bold text-foreground font-display mb-1">
                Have a specific question not covered here?
              </h3>
              <p className="text-xs text-muted">
                Our technology team is glad to provide a clear, technical answer without sales pressure.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
            >
              Ask an Architect
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
