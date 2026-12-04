import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Vipani — Visprisca Private Limited",
  description:
    "How Visprisca Private Limited collects, uses, and safeguards business contact information submitted through Vipani.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      body: "When you submit a consultation request or contact inquiry on vipani.visprisca.com, we collect only the details you voluntarily provide—such as your name, work email address, company name, project scope notes, and selected service area.",
    },
    {
      title: "2. How Information Is Used",
      body: "Business contact details are used solely to respond to your inquiry, schedule engineering discovery discussions, prepare project proposals, and maintain ongoing client communications. We do not sell, rent, or trade contact lists to third parties.",
    },
    {
      title: "3. Interactive Tools & Local Processing",
      body: "Inputs entered into our planning calculators (Website Cost Estimator, Automation ROI Calculator, and ERP Readiness Assessment) are evaluated directly within your browser session and are not transmitted unless you explicitly choose to share them during a consultation inquiry.",
    },
    {
      title: "4. Data Retention & Access Requests",
      body: "You may request access to, correction of, or deletion of business contact records held by Visprisca Private Limited at any time by writing to contact@visprisca.com.",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4 pb-8 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Legal · Visprisca Private Limited
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.08]">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#525560]">
              Effective: 2026 · Data Controller: Visprisca Private Limited
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((sec) => (
              <section key={sec.title} className="space-y-2.5">
                <h2 className="text-xl font-bold text-foreground font-display">{sec.title}</h2>
                <p className="text-sm sm:text-base text-[#525560] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="pt-8 border-t border-border flex flex-wrap gap-6 text-xs font-medium text-muted">
            <Link href="/terms" className="hover:text-foreground">Terms of Use →</Link>
            <Link href="/cookies" className="hover:text-foreground">Cookies Policy →</Link>
            <Link href="/security" className="hover:text-foreground">Security →</Link>
            <Link href="/contact" className="hover:text-foreground">Contact →</Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
