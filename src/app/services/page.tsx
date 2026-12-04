import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { servicesData } from "@/data/services";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Services: ERP, Websites, Software, Automation & Marketing | Vipani",
  description:
    "ERP, websites, custom software, e-commerce, AI automation, cloud, UI/UX, IT consulting, Meta ads and affiliate marketing — one accountable team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mb-16 pb-10 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted mb-4">
              Comprehensive Service Capabilities
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mb-6">
              Technology services built around{" "}
              <span className="text-gradient-accent">how your business works.</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              We help growing and mid-market companies modernize operations, connect fragmented software tools, and build scalable custom technology without generic templates or vendor lock-in.
            </p>
          </div>

          {/* All Services Grid */}
          <div className="divide-y divide-border">
            {servicesData.map((service, index) => (
              <div
                key={service.slug}
                className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group"
              >
                {/* Left Column: Number & Title */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="text-xs font-mono text-brand-600 font-semibold">
                    Service {String(index + 1).padStart(2, "0")} // {service.categoryTag}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                    {service.title}
                  </h2>
                  <p className="text-xs text-muted font-mono">{service.tagline}</p>
                </div>

                {/* Middle Column: Summary & Core Capabilities */}
                <div className="lg:col-span-6 space-y-5">
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {service.heroDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2">
                    {service.capabilities.map((cap) => (
                      <div key={cap.title} className="text-xs text-foreground/80 flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-brand-500 mt-0.5 shrink-0" />
                        <span className="font-medium">{cap.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs font-mono text-muted pt-2">
                    Technologies: {service.technologies.slice(0, 5).join(" · ")}
                  </div>
                </div>

                {/* Right Column: Link to Dedicated Service Page */}
                <div className="lg:col-span-2 lg:text-right pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center text-xs font-medium text-foreground hover:text-[#2563EB] transition-colors bg-white px-5 py-2.5 rounded-full border border-border hover:border-foreground shadow-subtle"
                  >
                    <span>View Service</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Need a Custom Approach Callout */}
          <div className="mt-16 p-8 sm:p-10 bg-white rounded-3xl border border-border shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground font-display mb-2">
                Need a combination of services or a custom scope?
              </h3>
              <p className="text-sm text-[#525560]">
                Many clients engage us for unified initiatives that span ERP configuration, custom customer portals, and automated data pipelines. We&apos;re glad to review your requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-full bg-[#101114] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors shrink-0"
            >
              Request a consultation
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
