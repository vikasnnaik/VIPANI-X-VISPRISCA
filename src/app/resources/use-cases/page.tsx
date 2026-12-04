import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Operational Use Cases | Vipani Resources",
  description:
    "Real business use cases — problem, solution, implementation and outcome — across inventory, billing, dispatch and portals.",
  path: "/resources/use-cases",
});

export default function UseCasesPage() {
  const useCases = [
    {
      title: "Automating Multi-Hub Warehouse Inventory Allocation",
      industry: "Logistics & Regional Distribution",
      problem: "Orders arrived faster than warehouse staff could verify stock across three regional transit depots, leading to duplicate shipments and stockouts.",
      solution: "Implemented an integrated ERP stock ledger with real-time inter-facility transfers, barcode scanning intake, and automated order fulfillment routing.",
      implementation: "Configured central ERP inventory engine, deployed mobile rugged scanner terminals in warehouses, and connected courier shipping APIs.",
      expectedOutcome: "Eliminated inventory record variances, reduced picking errors to near zero, and accelerated daily dispatch turnaround.",
    },
    {
      title: "Self-Service B2B Wholesale Ordering with Tier Pricing",
      industry: "Industrial Supply Wholesale",
      problem: "Commercial trade accounts had to call sales representatives to place recurring weekly orders, creating pricing errors and delayed order confirmations.",
      solution: "Engineered a B2B wholesale ordering catalog where trade customers log in, view contract-specific tiered price books, and enter bulk SKU orders.",
      implementation: "Built a Next.js digital commerce portal with Net-30 credit limits and direct webhook integration into accounting ledgers.",
      expectedOutcome: "65% of repeat wholesale reorders moved to 24/7 self-service ordering, freeing sales reps to focus on landing new commercial accounts.",
    },
    {
      title: "Digitizing Field Inspections & Automated Invoicing",
      industry: "Commercial Field Services",
      problem: "Field technicians filled out paper inspection clipboards that took up to 5 business days to return to headquarters before client invoices were mailed.",
      solution: "Built a touch-friendly progressive web app with offline photo capture, digital client signatures, and automated PDF invoice generation.",
      implementation: "Engineered mobile-responsive web console with IndexedDB local caching and automated email invoicing via SendGrid API.",
      expectedOutcome: "Turnaround from completed job to sent invoice dropped from 5 days to 15 minutes, accelerating cash collection cycles.",
    },
    {
      title: "Automated Vendor PDF Invoice 3-Way Matching",
      industry: "Manufacturing & Sourcing",
      problem: "Accounting clerks spent 20 hours each week manually keying vendor PDF bills and cross-checking them against paper receiving slips.",
      solution: "Deployed an automated document parsing pipeline that extracts line items from incoming invoice PDFs and compares them against Purchase Orders.",
      implementation: "Engineered OCR/document extraction webhook pipeline with confidence scoring and human-in-the-loop review queues.",
      expectedOutcome: "Document processing time dropped from 20 minutes to under 30 seconds per invoice, preventing overpayments and duplicate billing.",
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
              <span className="text-brand-600 font-semibold">Use Cases</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Operational business use cases.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Explore concrete scenarios structured strictly around Problem → Solution → Implementation → Expected Outcome.
            </p>
          </div>

          {/* Use Cases Grid */}
          <div className="space-y-8">
            {useCases.map((uc) => (
              <div key={uc.title} className="p-8 bg-white rounded-2xl border border-border space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-border gap-2">
                  <h2 className="text-xl font-bold text-foreground font-display">{uc.title}</h2>
                  <span className="text-xs font-mono text-brand-600 bg-brand-50 px-2.5 py-1 rounded">
                    {uc.industry}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs leading-relaxed">
                  <div className="space-y-1 p-4 bg-[#F7F8FA] rounded-xl border border-border">
                    <span className="font-semibold text-red-600 uppercase tracking-wider font-mono text-[10px] block">
                      1. Operational Problem
                    </span>
                    <p className="text-muted">{uc.problem}</p>
                  </div>

                  <div className="space-y-1 p-4 bg-[#F7F8FA] rounded-xl border border-border">
                    <span className="font-semibold text-brand-600 uppercase tracking-wider font-mono text-[10px] block">
                      2. Solution Architecture
                    </span>
                    <p className="text-muted">{uc.solution}</p>
                  </div>

                  <div className="space-y-1 p-4 bg-[#F7F8FA] rounded-xl border border-border">
                    <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block">
                      3. Technical Delivery
                    </span>
                    <p className="text-muted">{uc.implementation}</p>
                  </div>

                  <div className="space-y-1 p-4 bg-emerald-50/50 rounded-xl border border-emerald-200">
                    <span className="font-semibold text-emerald-700 uppercase tracking-wider font-mono text-[10px] block">
                      4. Expected Outcome
                    </span>
                    <p className="text-foreground font-medium">{uc.expectedOutcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="p-8 bg-[#F7F8FA] rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1">
              <h3 className="text-lg font-bold text-foreground font-display">
                Have a similar operational challenge?
              </h3>
              <p className="text-xs text-muted">
                Our technology team can map out an architectural plan tailored to your team's specific workflows.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
            >
              Discuss Your Workflow
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
