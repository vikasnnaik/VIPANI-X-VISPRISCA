import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { industriesData } from "@/data/industries";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Customers & Industries Served | Vipani",
  description:
    "How Vipani helps distributors, manufacturers, retailers, service firms and healthcare teams modernize operations and grow.",
  path: "/customers",
});

export default function CustomersPage() {
  const businessSizes = [
    {
      size: "High-Growth Startups",
      challenges: "Need for rapid speed-to-market without accumulating unmaintainable architectural debt.",
      solution: "Pragmatic full-stack MVPs, scalable PostgreSQL architectures, and clean OpenAPI endpoints.",
      ctaHref: "/industries/startups",
    },
    {
      size: "Owner-Operated Mid-Market SMEs",
      challenges: "Outgrowing fragmented Excel spreadsheets and feeling priced out by enterprise IT consultancies.",
      solution: "Right-sized open ERP implementations (Odoo/ERPNext) that unify inventory and accounting without six-figure fees.",
      ctaHref: "/industries/small-business",
    },
    {
      size: "Established Multi-Entity Enterprises",
      challenges: "Managing multiple warehouse facilities, disparate legacy software databases, and complex vendor billing.",
      solution: "Unified cloud ERP architectures with automated inter-company ledger consolidation and 3-way PO matching.",
      ctaHref: "/services/erp-solutions",
    },
  ];

  const customerJourney = [
    {
      step: "01",
      title: "Discovery & Process Mapping",
      description: "We audit your existing software, document workflows, and pain points directly with your operational staff.",
    },
    {
      step: "02",
      title: "Pragmatic Architecture Planning",
      description: "We design a phased implementation roadmap with fixed deliverables, avoiding unnecessary complexity.",
    },
    {
      step: "03",
      title: "Precision Data Migration & Build",
      description: "We configure systems, build custom software, and reconcile historical data records with strict accuracy.",
    },
    {
      step: "04",
      title: "Live Staff Onboarding & Cutover",
      description: "We train accounting, warehouse, and operational personnel with role-based manuals and supervise go-live.",
    },
    {
      step: "05",
      title: "Ongoing Maintenance & SLA Advisory",
      description: "We remain your accountable engineering partner for ongoing enhancements, updates, and telemetry.",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-12 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Who We Work With & How We Deliver
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Technology partnerships built for real operational scale.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We partner with businesses that value operational clarity, reliable software, and accountable technical execution. We do not invent fake client testimonials—we deliver dependable systems configured around real business logic.
            </p>
          </div>

          {/* Solutions by Business Size */}
          <div className="space-y-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Operational Fit
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Solutions Tailored to Your Scale
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {businessSizes.map((tier) => (
                <div key={tier.size} className="p-7 bg-white rounded-2xl border border-border space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground font-display">{tier.size}</h3>
                    <div className="text-xs space-y-1">
                      <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block">
                        Typical Bottlenecks
                      </span>
                      <p className="text-muted leading-relaxed">{tier.challenges}</p>
                    </div>
                    <div className="text-xs space-y-1 pt-2">
                      <span className="font-semibold text-brand-600 uppercase tracking-wider font-mono text-[10px] block">
                        Vipani Delivery Approach
                      </span>
                      <p className="text-foreground leading-relaxed">{tier.solution}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Link
                      href={tier.ctaHref}
                      className="inline-flex items-center text-xs font-mono font-medium text-foreground hover:text-brand-500 transition-colors"
                    >
                      <span>Explore this scale</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industries Directory */}
          <div className="space-y-8 pt-10 border-t border-border">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Industry Sectors
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Dedicated Industry Architectures
              </h2>
              <p className="text-sm text-muted max-w-2xl mt-1">
                Explore how we address the distinct regulatory, supply chain, and commercial requirements of your sector.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {industriesData.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="p-6 bg-white rounded-xl border border-border hover:border-brand-500 transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-foreground group-hover:text-brand-600 transition-colors font-display">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                      {ind.heroDescription}
                    </p>
                  </div>
                  <div className="pt-4 text-xs font-mono text-muted flex items-center justify-between">
                    <span>View Industry</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-brand-600 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Journey Framework */}
          <div className="space-y-8 pt-10 border-t border-border">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Client Engagement Journey
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                How We Partner with Your Team
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {customerJourney.map((stage) => (
                <div key={stage.step} className="p-5 bg-white rounded-xl border border-border space-y-2">
                  <div className="text-xs font-mono text-brand-600 font-semibold">{stage.step} //</div>
                  <h3 className="text-sm font-bold text-foreground font-display">{stage.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conversion CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Have an operational challenge in your business?
              </h3>
              <p className="text-sm text-[#8C90A0]">
                We’re always glad to review your workflows and discuss pragmatic technology options without sales pressure.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-[#101114] font-mono text-xs font-semibold hover:bg-brand-500 hover:text-white transition-colors shrink-0"
            >
              Get in Touch
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
