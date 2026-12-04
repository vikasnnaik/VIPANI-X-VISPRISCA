import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AmbientVideo from "@/components/videos/AmbientVideo";

export const metadata: Metadata = buildMetadata({
  title: "1-Minute Video Explainers | Vipani Resources",
  description:
    "Bite-sized, one-minute video explainers covering ERP fundamentals, website tips, workflow automation, and cloud reliability.",
  path: "/resources/short-videos",
});

export default function ShortVideosPage() {
  const shortExplainers = [
    {
      title: "What is an ERP in 60 Seconds?",
      category: "ERP Explained",
      duration: "1:00",
      description: "How an enterprise resource planning system unifies accounting, stock, and sales into one relational ledger.",
    },
    {
      title: "Why Headless Websites Outperform WordPress",
      category: "Website Tips",
      duration: "1:15",
      description: "The architectural difference between monolithic CMS plugins and decoupled Next.js static edge rendering.",
    },
    {
      title: "How 3-Way Matching Prevents Vendor Overbilling",
      category: "Automation",
      duration: "1:05",
      description: "Comparing purchase orders, goods receipts, and vendor invoices automatically before issuing payments.",
    },
    {
      title: "B2B Wholesale Ordering vs. Retail Checkout",
      category: "E-commerce",
      duration: "1:20",
      description: "Why trade customers need Net-30 invoicing, contract tier pricing, and bulk SKU entry matrices.",
    },
    {
      title: "Zero-Downtime Deployments Explained",
      category: "Cloud & DevOps",
      duration: "1:10",
      description: "How containerized blue/green traffic cutover updates production software without disrupting working teams.",
    },
    {
      title: "What is a Webhook and How Does it Save Hours?",
      category: "Business Automation",
      duration: "1:00",
      description: "Event-driven notifications that transfer data between software systems in milliseconds.",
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
              <span className="text-brand-600 font-semibold">1-Minute Videos</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              One-minute business technology explainers.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Concise, no-fluff video explainers answering core technology questions for busy business owners and operational leaders.
            </p>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shortExplainers.map((item, i) => (
              <div
                key={item.title}
                className="p-6 bg-white rounded-2xl border border-border space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <AmbientVideo
                    title={item.title}
                    type={
                      item.category.includes("ERP")
                        ? "erp"
                        : item.category.includes("Website")
                        ? "web"
                        : item.category.includes("E-commerce")
                        ? "ecommerce"
                        : "automation"
                    }
                    aspectRatio="aspect-video"
                    badge="Ambient Explainer"
                  />

                  <div>
                    <span className="text-[10px] font-mono uppercase text-brand-600 block mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-foreground font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-xs font-mono text-muted">
                  Recorded Video Explainer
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
