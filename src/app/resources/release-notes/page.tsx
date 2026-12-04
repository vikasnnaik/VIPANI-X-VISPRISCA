import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowLeft, Tag, Calendar, CheckCircle2, AlertCircle, Wrench, Sparkles, Layers } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { releaseNotesData } from "@/data/resources";

export const metadata: Metadata = buildMetadata({
  title: "Release Notes & Changelog | Vipani",
  description:
    "Recent improvements, ERP module enhancements, API releases and fixes across the Vipani engineering ecosystem.",
  path: "/resources/release-notes",
});

export default function ReleaseNotesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Link
            href="/resources"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-muted hover:text-accent mb-6 group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Resources
          </Link>

          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              Platform Engineering Changelog
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-6">
              Release Notes
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              Transparent changelog detailing architecture updates, ERP core enhancements, database optimizations, and platform maintenance deployed across client production environments.
            </p>
          </div>
        </section>

        {/* Release Notes Feed */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {releaseNotesData.map((note, index) => (
              <div
                key={note.version}
                className="border border-border rounded-xl p-6 sm:p-8 bg-card shadow-sm"
              >
                {/* Header of Release */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-border mb-6 gap-2">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 rounded bg-[#101114] text-white text-xs font-mono font-bold">
                      {note.version}
                    </span>
                    <span className="text-xs font-mono text-muted flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 text-accent" />
                      {note.releaseDate}
                    </span>
                  </div>
                  {index === 0 && (
                    <span className="inline-flex items-center text-[11px] font-mono uppercase tracking-wider bg-accent/10 text-accent px-2.5 py-0.5 rounded font-semibold self-start sm:self-auto">
                      Latest Production
                    </span>
                  )}
                </div>

                <p className="text-sm text-foreground font-medium mb-8 leading-relaxed">
                  {note.summary}
                </p>

                {/* Highlights */}
                {note.highlights && note.highlights.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-accent font-semibold mb-3 flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-2" />
                      Key Highlights & New Capabilities
                    </h3>
                    <ul className="space-y-2 text-xs text-secondary pl-5 list-disc">
                      {note.highlights.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Improvements */}
                {note.improvements && note.improvements.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold mb-3 flex items-center">
                      <Layers className="w-3.5 h-3.5 mr-2 text-muted" />
                      Performance & Architecture Improvements
                    </h3>
                    <ul className="space-y-2 text-xs text-secondary pl-5 list-disc">
                      {note.improvements.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Fixes */}
                {note.fixes && note.fixes.length > 0 && (
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold mb-3 flex items-center">
                      <Wrench className="w-3.5 h-3.5 mr-2 text-muted" />
                      Bug Fixes & Reliability Patches
                    </h3>
                    <ul className="space-y-2 text-xs text-secondary pl-5 list-disc">
                      {note.fixes.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer Assistance */}
          <div className="mt-16 border border-border rounded-xl p-6 bg-[#F7F8FA] text-center">
            <h3 className="text-base font-bold text-foreground font-display mb-2">
              Need a custom hotfix or scheduled migration window?
            </h3>
            <p className="text-xs text-secondary max-w-lg mx-auto mb-4">
              All Vipani SLA contracts include scheduled zero-downtime maintenance windows and staging validation prior to production rollouts.
            </p>
            <Link
              href="/support"
              className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-accent font-semibold hover:underline"
            >
              Review Support & Maintenance SLAs &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
