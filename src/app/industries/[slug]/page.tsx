import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata, metaDescription, firstSentence, breadcrumbSchema, faqSchema, serviceSchema, articleSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { industriesData } from "@/data/industries";
import { ArrowRight, Check } from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return industriesData.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = industriesData.find((i) => i.slug === slug);
  if (!ind) return { title: "Industry Not Found | Vipani" };
  return buildMetadata({
    title: `${ind.name} Technology Solutions | Vipani`,
    description: metaDescription(firstSentence(ind.heroDescription), ind.heroHeadline, ind.heroDescription),
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const ind = industriesData.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <JsonLd
        data={[
          serviceSchema({
            name: `${ind.name} technology solutions`,
            serviceType: "Business technology consulting and implementation",
            description: ind.heroDescription,
            path: `/industries/${ind.slug}`,
            offers: ind.recommendedServices.map((r) => r.title),
          }),
          breadcrumbSchema([
            { name: "Customers & industries", path: "/customers" },
            { name: ind.name, path: `/industries/${ind.slug}` },
          ]),
        ]}
      />
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Hero */}
          <div className="max-w-4xl space-y-6 pb-12 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted flex items-center space-x-2">
              <Link href="/customers" className="hover:text-foreground">Industries</Link>
              <span>/</span>
              <span className="text-[#2563EB] font-semibold">{ind.name}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.07]">
              {ind.heroHeadline}
            </h1>

            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              {ind.heroDescription}
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#101114] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors shadow-sm"
              >
                <span>Inquire for {ind.name}</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Challenges */}
            <div className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-muted">
                Industry Friction Points
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground font-display">
                Common Operational Bottlenecks
              </h2>
              <div className="space-y-4">
                {ind.challenges.map((c) => (
                  <div key={c.title} className="p-5 bg-white rounded-xl border border-border space-y-1.5">
                    <h3 className="text-sm font-bold text-foreground">{c.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{c.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-muted">
                Engineered Solutions
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground font-display">
                How Vipani Solves These Challenges
              </h2>
              <div className="space-y-4">
                {ind.solutions.map((s) => (
                  <div key={s.title} className="p-5 bg-[#F7F8FA] rounded-xl border border-border space-y-1.5">
                    <h3 className="text-sm font-bold text-foreground">{s.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{s.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Sector Capabilities
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-display">
              Standard Technical Deployments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ind.keyCapabilities.map((cap) => (
                <div key={cap} className="p-4 bg-white rounded-xl border border-border flex items-center space-x-3 text-xs text-foreground/90 font-medium">
                  <Check className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Representative Use Cases */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Representative Case Scenario
            </div>
            <div className="space-y-4">
              {ind.useCases.map((uc, i) => (
                <div key={i} className="p-6 bg-white rounded-2xl border border-border space-y-4">
                  <h3 className="text-base font-bold text-foreground font-display">{uc.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                    <div>
                      <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-1">
                        Operational Problem
                      </span>
                      <p className="text-muted leading-relaxed">{uc.problem}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-foreground uppercase tracking-wider font-mono text-[10px] block mb-1">
                        Vipani Architecture
                      </span>
                      <p className="text-muted leading-relaxed">{uc.solution}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-brand-700 uppercase tracking-wider font-mono text-[10px] block mb-1">
                        Business Outcome
                      </span>
                      <p className="text-foreground leading-relaxed font-medium">{uc.outcome}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Services */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Recommended Services
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ind.recommendedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="p-5 bg-white rounded-xl border border-border hover:border-brand-500 transition-colors flex items-center justify-between group"
                >
                  <span className="text-xs font-bold text-foreground group-hover:text-brand-600">{svc.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Modernize your {ind.name} operations
              </h3>
              <p className="text-sm text-[#8C90A0]">
                Connect with our systems architects to evaluate your workflows and roadmap.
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
