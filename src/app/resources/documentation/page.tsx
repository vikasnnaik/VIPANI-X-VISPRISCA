import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BookOpen, Check, Shield, Database, Terminal, Settings } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "User & Admin Documentation | Vipani Resources",
  description:
    "User guides, admin manuals, setup checklists and configuration documentation for systems implemented by Vipani.",
  path: "/resources/documentation",
});

export default function DocumentationPage() {
  const docCategories = [
    {
      title: "Getting Started",
      description: "Initial environment setup, user credential provisioning, and navigation fundamentals.",
      articles: [
        { title: "System Login, 2FA Setup, and Password Governance", audience: "All Users", time: "5 min" },
        { title: "Navigating Operational Dashboards & Custom View Filters", audience: "All Users", time: "7 min" },
        { title: "Personal Profile Settings & Email Notification Preferences", audience: "All Users", time: "4 min" },
      ],
    },
    {
      title: "ERP User Guides",
      description: "Daily operational manuals for accounting, warehouse staff, procurement, and sales operators.",
      articles: [
        { title: "Creating Customer Invoices & Applying Payment Settlements", audience: "Finance Staff", time: "8 min" },
        { title: "Logging Inter-Warehouse Stock Transfers & Pallet Moves", audience: "Warehouse Ops", time: "6 min" },
        { title: "Initiating Purchase Orders & 3-Way Goods Receipt Verification", audience: "Procurement", time: "9 min" },
        { title: "Generating Customer Quotations with Tiered Price Books", audience: "Sales Reps", time: "7 min" },
      ],
    },
    {
      title: "System Administration & Security",
      description: "Role-based access management, database backup verification, and audit trail inspection.",
      articles: [
        { title: "Configuring Role-Based Permission Matrices (RBAC)", audience: "System Admins", time: "12 min" },
        { title: "Setting Multi-Level Purchase Order Approval Thresholds", audience: "System Admins", time: "8 min" },
        { title: "Reviewing Security Audit Logs & Failed Login Reports", audience: "Security Admins", time: "6 min" },
        { title: "Verifying Automated Database Snapshot Restoration Points", audience: "DevOps & IT", time: "10 min" },
      ],
    },
    {
      title: "Troubleshooting & Routine Maintenance",
      description: "Resolving common operational bottlenecks, reconciliation variances, and printer/barcode issues.",
      articles: [
        { title: "Resolving Bank Feed Reconciliation Discrepancies", audience: "Accounting", time: "8 min" },
        { title: "Troubleshooting Mobile Barcode Scanner Network Disconnects", audience: "Warehouse Ops", time: "5 min" },
        { title: "Diagnosing Webhook Failure Queues & Re-triggering Events", audience: "Technical Admins", time: "11 min" },
      ],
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
              <span className="text-brand-600 font-semibold">Documentation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              User and Administrator Documentation.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Clear, step-by-step operating documentation and administrative manuals for business systems, ERP modules, and custom software architectures implemented by Vipani.
            </p>
          </div>

          {/* Documentation Categories & Article Lists */}
          <div className="space-y-12">
            {docCategories.map((cat) => (
              <div key={cat.title} className="p-8 bg-white rounded-2xl border border-border space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground font-display mb-1">{cat.title}</h2>
                  <p className="text-sm text-muted">{cat.description}</p>
                </div>

                <div className="divide-y divide-border pt-2 border-t border-border">
                  {cat.articles.map((art) => (
                    <div
                      key={art.title}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F7F8FA] p-2 rounded-lg transition-colors group"
                    >
                      <div>
                        <h3 className="text-sm font-semibold text-foreground group-hover:text-brand-600 transition-colors">
                          {art.title}
                        </h3>
                        <div className="text-xs font-mono text-muted flex items-center space-x-3 mt-0.5">
                          <span>Target: {art.audience}</span>
                          <span>·</span>
                          <span>Read time: {art.time}</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-brand-600 shrink-0 font-medium">
                        Read Guide →
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Need Custom Operational Manuals? */}
          <div className="p-8 bg-[#F7F8FA] rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-xl font-bold text-foreground font-display">
                Need role-specific manuals created for your company?
              </h3>
              <p className="text-xs sm:text-sm text-muted">
                Every enterprise implementation we deliver includes tailored Standard Operating Procedures (SOPs) and video screen recordings specifically matching your internal nomenclature.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
            >
              Inquire About Training
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
