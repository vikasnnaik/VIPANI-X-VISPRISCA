import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ebookGuides } from "@/data/resources";
import { BookOpen, Check, ArrowRight, Download } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Planning E-books & Architectural Playbooks | Vipani Resources",
  description:
    "Comprehensive, vendor-neutral planning guides on ERP selection, business process automation, and corporate website architecture.",
  path: "/resources/ebooks",
});

export default function EbooksPage() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted flex items-center space-x-2">
              <Link href="/resources" className="hover:text-foreground">Resources</Link>
              <span>/</span>
              <span className="text-brand-600 font-semibold">E-books & Guides</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              In-depth planning playbooks and architectural guides.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We author detailed, practical guides designed to help business owners, CFOs, and operations leaders make informed decisions before investing in enterprise software.
            </p>
          </div>

          {/* E-books Grid */}
          <div className="space-y-10">
            {ebookGuides.map((guide) => (
              <div
                key={guide.slug}
                className="p-8 bg-white rounded-2xl border border-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Metadata & Summary */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center space-x-3 text-xs font-mono">
                    <span className="text-brand-600 font-semibold">{guide.category}</span>
                    <span>·</span>
                    <span className="text-muted">{guide.readTimeOrDuration}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                    {guide.title}
                  </h2>

                  <p className="text-sm text-muted leading-relaxed">
                    {guide.summary}
                  </p>

                  <div className="text-xs font-mono text-muted pt-1">
                    Target Audience: <span className="text-foreground">{guide.targetAudience}</span>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/contact?resource=${encodeURIComponent(guide.title)}`}
                      className="inline-flex items-center px-5 py-2.5 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors"
                    >
                      <span>Request Guide Copy</span>
                      <Download className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>

                {/* Right: Table of Contents Preview */}
                <div className="lg:col-span-5 p-6 bg-[#F7F8FA] rounded-xl border border-border space-y-3 text-xs">
                  <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block">
                    Inside This Guide:
                  </span>
                  <div className="space-y-2">
                    {guide.tableOfContents.map((chapter) => (
                      <div key={chapter} className="flex items-start text-foreground/80 space-x-2">
                        <Check className="w-3.5 h-3.5 text-brand-500 mt-0.5 shrink-0" />
                        <span>{chapter}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
