import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { websitePackages, customServicePricingModels } from "@/data/pricing";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Pricing & Engagement Models | Vipani",
  description:
    "How Vipani prices work: fixed-scope milestone projects, website packages, and monthly retainers for support and marketing.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Header */}
          <div className="max-w-3xl space-y-5 pb-12 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Transparent Engagement Models
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
              Predictable pricing built on{" "}
              <span className="text-gradient-accent">clear deliverables.</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              We do not believe in hidden surprise fees or ambiguous hourly billings that never end. We offer structured packages for corporate websites and fixed-scope milestone proposals for custom software, ERP implementations, and process automations.
            </p>
          </div>

          {/* Section 1: Website Development Structured Packages */}
          <div className="space-y-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Website Development Packages
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Structured Web Engineering Tiers
              </h2>
              <p className="text-sm text-muted max-w-2xl mt-1">
                Transparent starting guidance for modern, fast corporate websites built with Next.js, TypeScript, and modern headless CMS platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {websitePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-7 sm:p-8 border flex flex-col justify-between ${
                    pkg.popular
                      ? "bg-white border-foreground shadow-card ring-1 ring-foreground"
                      : "bg-[#FFFFFF] border-border"
                  }`}
                >
                  <div className="space-y-4">
                    {pkg.popular && (
                      <span className="text-[10px] font-mono uppercase tracking-wider text-brand-600 font-bold bg-brand-50 px-2.5 py-0.5 rounded">
                        Most Popular for Mid-Market
                      </span>
                    )}

                    <div>
                      <h3 className="text-xl font-bold text-foreground font-display">{pkg.name}</h3>
                      <div className="text-2xl font-bold font-mono text-foreground mt-2">{pkg.startingPrice}</div>
                      <div className="text-xs font-mono text-muted mt-1">Estimated timeline: {pkg.timeline}</div>
                    </div>

                    <p className="text-xs text-muted leading-relaxed pb-4 border-b border-border">
                      {pkg.tagline}
                    </p>

                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase text-muted tracking-wider">Package Inclusions</div>
                      {pkg.features.map((feat) => (
                        <div key={feat} className="text-xs text-foreground/90 flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-brand-500 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border mt-6">
                    <Link
                      href={`/contact?service=Website+Development&package=${encodeURIComponent(pkg.name)}`}
                      className={`w-full py-3 rounded-lg font-mono text-xs font-medium flex items-center justify-center transition-colors ${
                        pkg.popular
                          ? "bg-foreground hover:bg-brand-500 text-white"
                          : "bg-[#F7F8FA] hover:bg-foreground hover:text-white text-foreground border border-border"
                      }`}
                    >
                      <span>{pkg.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Custom Enterprise Scope (ERP, Custom Software, Automation) */}
          <div className="space-y-8 pt-10 border-t border-border">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Enterprise & Bespoke Systems
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Custom Scoping for ERP, Software & Automation
              </h2>
              <p className="text-sm text-muted max-w-3xl mt-1">
                Because every business possesses unique operational models, inventory configurations, and database volumes, we provide tailored milestone proposals based on rigorous technical audits.
              </p>
            </div>

            <div className="space-y-8">
              {customServicePricingModels.map((model) => (
                <div key={model.serviceId} className="p-8 bg-white rounded-2xl border border-border space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border gap-2">
                    <div>
                      <span className="text-xs font-mono text-brand-600 uppercase font-semibold">Service Architecture</span>
                      <h3 className="text-xl font-bold text-foreground font-display">{model.serviceName}</h3>
                    </div>
                    <span className="text-xs font-mono text-muted bg-[#F7F8FA] px-3 py-1 rounded-md border border-border">
                      Model: {model.approach}
                    </span>
                  </div>

                  <p className="text-sm text-muted leading-relaxed max-w-3xl">
                    {model.summary}
                  </p>

                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                      What Determines the Investment:
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {model.pricingFactors.map((factor) => (
                        <div key={factor.title} className="p-4 bg-[#F7F8FA] rounded-xl border border-border space-y-1">
                          <div className="text-xs font-bold text-foreground">{factor.title}</div>
                          <div className="text-xs text-muted">{factor.description}</div>
                          <div className="text-[10px] font-mono text-brand-600 pt-1">Impact: {factor.impact}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {model.sampleRangesOrTiers && (
                    <div className="pt-4 border-t border-border space-y-3">
                      <div className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                        Typical Implementation Phasing:
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        {model.sampleRangesOrTiers.map((tier) => (
                          <div key={tier.tier} className="p-4 bg-white rounded-xl border border-border space-y-1">
                            <div className="font-bold text-foreground">{tier.tier}</div>
                            <div className="text-muted">{tier.description}</div>
                            <div className="text-[11px] font-mono text-brand-600 pt-1">{tier.scope}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <Link
                      href={`/contact?service=${encodeURIComponent(model.serviceName)}`}
                      className="inline-flex items-center text-xs font-mono font-medium text-foreground hover:text-brand-500 transition-colors"
                    >
                      <span>Request a custom proposal for {model.serviceName}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Cost Estimator Free Tool Callout */}
          <div className="p-8 bg-[#F7F8FA] rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono text-brand-600 uppercase font-semibold">Interactive Calculator</span>
              <h3 className="text-xl font-bold text-foreground font-display">
                Calculate an immediate estimate for your website project.
              </h3>
              <p className="text-xs sm:text-sm text-muted">
                Use our interactive Website Project Cost Estimator tool to calculate estimated timelines and investment ranges based on your desired page count, CMS requirements, and interactive features.
              </p>
            </div>
            <Link
              href="/tools/website-cost-estimator"
              className="px-6 py-3 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
            >
              Open Cost Estimator
            </Link>
          </div>

          {/* Conversion CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Ready to review your project scope?
              </h3>
              <p className="text-sm text-[#8C90A0]">
                We provide fixed-scope proposals broken into transparent milestones so your leadership team has complete budget certainty.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-[#101114] font-mono text-xs font-semibold hover:bg-brand-500 hover:text-white transition-colors shrink-0"
            >
              Request a Proposal
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
