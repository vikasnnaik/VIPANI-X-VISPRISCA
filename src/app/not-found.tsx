import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Page Not Found | Vipani",
  robots: { index: false, follow: true },
};

const quickLinks = [
  { name: "Services", href: "/services", desc: "ERP, websites, custom software and more" },
  { name: "Resources", href: "/resources", desc: "Guides, articles and documentation" },
  { name: "Free Tools", href: "/tools", desc: "Cost, ROI and readiness calculators" },
  { name: "Contact", href: "/contact", desc: "Talk to our team" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted font-mono">
              Error 404
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.08]">
              We couldn&apos;t find that page.
            </h1>
            <p className="text-base text-[#525560] max-w-xl">
              The link may be outdated or the page may have moved. Try one of these instead, or head back to the homepage.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {quickLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group p-5 rounded-xl bg-white border border-border hover:shadow-card-hover transition-shadow"
              >
                <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                  <span>{l.name}</span>
                  <ArrowRight className="w-4 h-4 text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-muted mt-1">{l.desc}</p>
              </Link>
            ))}
          </div>

          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#101114] text-white text-[13px] font-medium hover:bg-brand-600 transition-colors"
          >
            Back to homepage
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
