import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Video, Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Webinars & Technology Strategy Sessions | Vipani Resources",
  description:
    "Live and recorded technical strategy sessions on ERP migrations, business process automation, and scalable web architecture.",
  path: "/resources/webinars",
});

export default function WebinarsPage() {
  const webinars = [
    {
      title: "How to Avoid the 6 Most Common ERP Implementation Failures",
      status: "Recorded Session",
      duration: "48 Minutes",
      speaker: "Vipani Architecture Advisory Team",
      summary:
        "An in-depth breakdown of why 50% of enterprise ERP projects exceed budgets or get delayed, and how to structure data migration and user training to ensure project success.",
      topics: ["Data sanitization before migration", "Managing custom code scope creep", "User onboarding and role-based training"],
    },
    {
      title: "Building Scalable B2B Ordering Portals for Wholesale Distributors",
      status: "Recorded Session",
      duration: "42 Minutes",
      speaker: "Commercial Systems Engineering Lead",
      summary:
        "Demonstrating how to configure contract-specific price tiers, Net-30 credit checks, and automated warehouse fulfillment webhooks.",
      topics: ["Trade credit limit enforcement", "Real-time multi-warehouse stock reservation", "Automated invoice posting to accounting"],
    },
    {
      title: "Practical AI & Document Processing: Beyond the Marketing Hype",
      status: "Recorded Session",
      duration: "36 Minutes",
      speaker: "Process Automation Engineering Group",
      summary:
        "A practical look at how optical character recognition and language models extract line items from supplier PDFs into ERP ledgers with strict verification guardrails.",
      topics: ["Confidence scoring thresholds", "Human-in-the-loop review queues", "Audit logging & compliance protection"],
    },
  ];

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
              <span className="text-brand-600 font-semibold">Webinars</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Technical webinars and recorded strategy sessions.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Recorded technical deep-dives and architectural discussions exploring real-world implementations, software selection criteria, and operational optimization.
            </p>
          </div>

          {/* Webinars Grid */}
          <div className="space-y-8 max-w-4xl">
            {webinars.map((webinar) => (
              <div key={webinar.title} className="p-8 bg-white rounded-2xl border border-border space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-brand-600 font-semibold bg-brand-50 px-2.5 py-1 rounded">
                    {webinar.status}
                  </span>
                  <span className="text-muted">Duration: {webinar.duration}</span>
                </div>

                <h2 className="text-xl font-bold text-foreground font-display">
                  {webinar.title}
                </h2>

                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {webinar.summary}
                </p>

                <div className="pt-2 text-xs font-mono text-muted">
                  Presented by {webinar.speaker}
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <Link
                    href={`/contact?webinar=${encodeURIComponent(webinar.title)}`}
                    className="inline-flex items-center text-xs font-mono font-medium text-foreground hover:text-brand-500 transition-colors"
                  >
                    <span>Request Recording Access</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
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
