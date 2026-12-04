import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { tutorialsList } from "@/data/resources";
import { Check, Compass, ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Step-by-Step Technical Tutorials | Vipani Resources",
  description:
    "Practical step-by-step guides on ERP inventory data preparation, role-based access design, and API webhook configurations.",
  path: "/resources/tutorials",
});

export default function TutorialsPage() {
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
              <span className="text-brand-600 font-semibold">Technical Tutorials</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Step-by-step implementation tutorials.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Hands-on technical walkthroughs covering data sanitization, migration roadmaps, role-based permission designs, and enterprise integration patterns.
            </p>
          </div>

          {/* Tutorials List */}
          <div className="space-y-12">
            {tutorialsList.map((tutorial) => (
              <div
                key={tutorial.slug}
                className="p-8 bg-white rounded-2xl border border-border space-y-6 max-w-4xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-brand-600 font-semibold">{tutorial.category}</span>
                  <span className="text-muted">Difficulty: {tutorial.difficulty} · {tutorial.readTimeOrDuration}</span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground font-display mb-2">
                    {tutorial.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {tutorial.summary}
                  </p>
                </div>

                {/* Steps List */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                    Tutorial Breakdown:
                  </div>
                  <div className="space-y-3">
                    {tutorial.steps.map((st) => (
                      <div key={st.stepNumber} className="p-4 bg-[#F7F8FA] rounded-xl border border-border space-y-1">
                        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-foreground">
                          <span className="text-brand-600">{st.stepNumber}.</span>
                          <span>{st.title}</span>
                        </div>
                        <p className="text-xs text-muted leading-relaxed pl-5">{st.details}</p>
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
