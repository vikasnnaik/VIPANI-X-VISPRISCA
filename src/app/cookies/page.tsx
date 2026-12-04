import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "Cookies Policy | Vipani — Visprisca Private Limited",
  description:
    "Overview of essential technical cookies and browser storage behavior on vipani.visprisca.com.",
  path: "/cookies",
});

export default function CookiesPage() {
  const sections = [
    {
      title: "1. Minimal Browser Storage",
      body: "vipani.visprisca.com is engineered as a fast, static-first business technology website. We avoid invasive third-party advertising trackers and behavioral retargeting scripts.",
    },
    {
      title: "2. Essential Functional State",
      body: "Your browser may store temporary session state strictly needed for navigation stability, form input preservation during a consultation inquiry, or accessibility preferences such as reduced motion.",
    },
    {
      title: "3. Managing Cookie Preferences",
      body: "You can inspect, restrict, or clear cookies and site storage at any time directly through your browser privacy settings without impacting access to our documentation, service guides, or planning calculators.",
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
              Cookies Policy
            </h1>
            <p className="text-sm text-[#525560]">
              Effective: 2026 · Applies to vipani.visprisca.com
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
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy →</Link>
            <Link href="/security" className="hover:text-foreground">Security →</Link>
            <Link href="/contact" className="hover:text-foreground">Contact →</Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
