import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Users, Check, ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "CRM for Everyone: The Educational Guide | Vipani Resources",
  description:
    "A vendor-neutral guide to CRM: how it works, pipeline stages, and how it connects to sales and operations.",
  path: "/resources/crm-guide",
});

export default function CrmGuidePage() {
  const sections = [
    {
      title: "1. What CRM Actually Is (and Isn't)",
      content:
        "A Customer Relationship Management (CRM) system is not just an address book or digital rolodex. At its core, a CRM is an institutional memory of every interaction, quote, meeting, and commercial agreement your company has with customers and prospects.",
    },
    {
      title: "2. The 4 Essential CRM Workflows",
      content:
        "A healthy CRM coordinates four primary workflows: Lead Ingestion & Qualification (capturing inquiries from web forms and events), Opportunity & Deal Pipeline Management (tracking quote status and expected close dates), Customer Communication History (email and meeting logs), and Automated Billing Handoffs.",
    },
    {
      title: "3. The Critical Link: CRM + ERP Integration",
      content:
        "CRM systems fail when they are isolated from daily operations. When sales reps quote delivery timelines without knowing warehouse stock, or quote custom prices without knowing manufacturing margins, customer satisfaction suffers. Integrating CRM directly into your ERP ensures that when a deal closes, it immediately creates sales orders and notifies fulfillment.",
    },
    {
      title: "4. Why Most CRM Implementations Suffer Low Adoption",
      content:
        "The number one reason sales teams abandon CRMs is administrative bloat: systems that require 30 unnecessary form fields just to log a 5-minute phone call. Successful implementations prioritize lean, mobile-friendly forms that save reps time rather than burdening them.",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted flex items-center space-x-2">
              <Link href="/resources" className="hover:text-foreground">Resources</Link>
              <span>/</span>
              <span className="text-brand-600 font-semibold">Educational Guide</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              CRM for Everyone: The vendor-neutral guide.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              An educational overview explaining how Customer Relationship Management systems work, how to connect them with operational fulfillment, and how to avoid adoption pitfalls.
            </p>
          </div>

          {/* Guide Content Sections */}
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title} className="p-8 bg-white rounded-2xl border border-border space-y-3">
                <h2 className="text-xl font-bold text-foreground font-display">{section.title}</h2>
                <p className="text-sm text-muted leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>

          {/* Compare Tools Link */}
          <div className="p-8 bg-[#F7F8FA] rounded-2xl border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-foreground font-display">
                Need to compare specific CRM software options?
              </h3>
              <p className="text-xs text-muted">
                Review our architectural comparison matrix evaluating open-source vs. commercial enterprise CRM tools.
              </p>
            </div>
            <Link
              href="/resources/compare-crm"
              className="px-5 py-2.5 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
            >
              Compare Options →
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
