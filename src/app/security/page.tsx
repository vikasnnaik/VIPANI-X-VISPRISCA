import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "Security & Engineering Controls | Vipani — Visprisca Private Limited",
  description:
    "Security architecture principles, data isolation practices, and engineering governance across Vipani client deliverables.",
  path: "/security",
});

export default function SecurityPage() {
  const controls = [
    {
      title: "1. Tenant & Environment Isolation",
      body: "Client ERP deployments, relational databases, and custom portals are architected with dedicated database instances or strict row-level access controls inside isolated cloud VPC networks.",
    },
    {
      title: "2. Role-Based Access & Auditability",
      body: "Business applications enforce least-privilege role permissions (RBAC), encrypted credential hashing, TLS transport encryption, and auditable change logs on sensitive financial and inventory operations.",
    },
    {
      title: "3. Sovereign Source & Dependency Hygiene",
      body: "Systems are built on actively maintained open-source foundations (TypeScript, React, Next.js, PostgreSQL) with clean repository delivery and zero hidden proprietary runtime dependencies.",
    },
    {
      title: "4. Reporting a Security Concern",
      body: "If you discover a potential security issue on vipani.visprisca.com or any Vipani-managed endpoint, please contact contact@visprisca.com with reproduction details.",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4 pb-8 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Trust &amp; Governance · Visprisca Private Limited
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.08]">
              Security &amp; Controls
            </h1>
            <p className="text-sm text-[#525560]">
              How Vipani approaches infrastructure isolation, access governance, and durable software engineering.
            </p>
          </div>

          <div className="space-y-8">
            {controls.map((sec) => (
              <section key={sec.title} className="space-y-2.5">
                <h2 className="text-xl font-bold text-foreground font-display">{sec.title}</h2>
                <p className="text-sm sm:text-base text-[#525560] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="pt-8 border-t border-border flex flex-wrap gap-6 text-xs font-medium text-muted">
            <Link href="/terms" className="hover:text-foreground">Terms of Use →</Link>
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy →</Link>
            <Link href="/cookies" className="hover:text-foreground">Cookies Policy →</Link>
            <Link href="/contact" className="hover:text-foreground">Contact →</Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
