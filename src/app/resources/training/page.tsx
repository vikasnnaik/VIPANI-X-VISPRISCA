import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GraduationCap, Users, Check, Calendar, ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Training, Workshops & User Onboarding | Vipani Resources",
  description:
    "Role-based ERP training, user onboarding programs, administrative workshops, and operational technology education for mid-market teams.",
  path: "/resources/training",
});

export default function TrainingPage() {
  const trainingPrograms = [
    {
      title: "ERP User & Operator Onboarding",
      targetAudience: "Accounting clerks, warehouse teams, procurement staff, sales reps",
      format: "Hands-on role-based workshops with tailored simulation sandboxes",
      duration: "1 to 3 Weeks (Phased Modules)",
      curriculum: [
        "Daily order entry and quotation creation workflows",
        "Barcode scanning, stock transfers, and physical cycle counting",
        "Vendor invoice processing and 3-way matching approvals",
        "General ledger posting, journal entries, and bank reconciliation",
      ],
    },
    {
      title: "System Administrator & Governance Workshop",
      targetAudience: "Internal IT managers, operations directors, system admins",
      format: "Technical coaching on database backups, access control, and schema updates",
      duration: "3 Full-Day Intensive Sessions",
      curriculum: [
        "Configuring custom role-based permissions and approval matrices",
        "Managing automated daily cloud database snapshot restorations",
        "Inspecting security audit logs, failed logins, and webhook queues",
        "Exporting audit-ready data for external compliance reviews",
      ],
    },
    {
      title: "Custom Software & Portal Operator Training",
      targetAudience: "Field dispatchers, customer service managers, portal operators",
      format: "Interactive video sessions and customized Standard Operating Procedure (SOP) manuals",
      duration: "1 Week Structured Walkthroughs",
      curriculum: [
        "Managing field technician assignments and real-time dispatch boards",
        "Client portal document approval workflows and customer account verification",
        "Exporting reporting datasets into spreadsheet and business intelligence tools",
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
              <span className="text-brand-600 font-semibold">Training & Workshops</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Training, onboarding, and technology workshops.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Software is only as good as the team using it. We provide structured, role-specific onboarding and interactive workshops so your employees adopt new systems with confidence.
            </p>
          </div>

          {/* Programs Grid */}
          <div className="space-y-8">
            {trainingPrograms.map((program) => (
              <div key={program.title} className="p-8 bg-white rounded-2xl border border-border space-y-6 max-w-4xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-border gap-2">
                  <h2 className="text-xl font-bold text-foreground font-display">{program.title}</h2>
                  <span className="text-xs font-mono text-muted bg-[#F7F8FA] px-3 py-1 rounded border border-border">
                    {program.duration}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono text-muted">
                  <div>Audience: <span className="text-foreground">{program.targetAudience}</span></div>
                  <div>Format: <span className="text-foreground">{program.format}</span></div>
                </div>

                <div className="space-y-3 pt-3 border-t border-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                    Core Curriculum Modules
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {program.curriculum.map((item) => (
                      <div key={item} className="text-xs text-foreground/80 flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Request Custom Training */}
          <div className="p-8 bg-[#F7F8FA] rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-4xl">
            <div>
              <h3 className="text-lg font-bold text-foreground font-display mb-1">
                Need customized training for an upcoming system launch?
              </h3>
              <p className="text-xs text-muted">
                We develop customized Standard Operating Procedure (SOP) manuals and video walkthroughs tailored to your company's workflows.
              </p>
            </div>
            <Link
              href="/contact?service=Training"
              className="px-5 py-2.5 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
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
