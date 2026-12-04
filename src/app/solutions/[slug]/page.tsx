import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata, metaDescription, firstSentence, breadcrumbSchema, faqSchema, serviceSchema, articleSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { solutionsData } from "@/data/solutions";
import { ArrowRight, Check } from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return solutionsData.map((sol) => ({
    slug: sol.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sol = solutionsData.find((s) => s.slug === slug);
  if (!sol) return { title: "Solution Not Found | Vipani" };
  return buildMetadata({
    title: `${sol.title} Solutions for Growing Businesses | Vipani`,
    description: metaDescription(sol.headline, firstSentence(sol.description), sol.description),
    path: `/solutions/${sol.slug}`,
  });
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const sol = solutionsData.find((s) => s.slug === slug);
  if (!sol) notFound();

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <JsonLd
        data={[
          serviceSchema({
            name: sol.title,
            serviceType: sol.title,
            description: sol.description,
            path: `/solutions/${sol.slug}`,
            offers: sol.recommendedServices.map((r) => r.title),
          }),
          breadcrumbSchema([{ name: sol.title, path: `/solutions/${sol.slug}` }]),
        ]}
      />
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Hero */}
          <div className="max-w-4xl space-y-6 pb-12 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted flex items-center space-x-2">
              <Link href="/platform" className="hover:text-foreground">Solutions</Link>
              <span>/</span>
              <span className="text-[#2563EB] font-semibold">{sol.title}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.07]">
              {sol.headline}
            </h1>

            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              {sol.description}
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#101114] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors shadow-sm"
              >
                <span>Discuss {sol.title}</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          {/* Target Outcomes */}
          <div className="space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Target Outcomes
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
              Measurable Operational Impact
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sol.targetOutcomes.map((outcome) => (
                <div key={outcome} className="p-5 bg-white rounded-xl border border-border flex items-start space-x-3">
                  <Check className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-foreground/90 font-medium">{outcome}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Capabilities */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Technical Execution
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
              How Vipani Implements This Solution
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {sol.keyCapabilities.map((cap) => (
                <div key={cap} className="p-6 bg-[#F7F8FA] rounded-xl border border-border space-y-2">
                  <div className="text-xs font-mono text-brand-600">Capability //</div>
                  <h3 className="text-sm font-bold text-foreground font-display">{cap}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Real-World Workflow Comparison */}
          <div className="p-8 bg-white rounded-2xl border border-border space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Operational Contrast
            </div>
            <h3 className="text-xl font-bold text-foreground font-display">
              Workflow Transformation
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-5 bg-[#F7F8FA] rounded-xl border border-border space-y-2">
                <span className="text-[10px] font-mono uppercase text-red-600 font-semibold">Typical Status Quo</span>
                <p className="text-muted leading-relaxed">{sol.exampleWorkflow.before}</p>
              </div>

              <div className="p-5 bg-emerald-50/50 rounded-xl border border-emerald-200 space-y-2">
                <span className="text-[10px] font-mono uppercase text-emerald-700 font-semibold">Vipani Connected Architecture</span>
                <p className="text-foreground leading-relaxed font-medium">{sol.exampleWorkflow.after}</p>
              </div>
            </div>
          </div>

          {/* Recommended Core Services */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Relevant Services
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sol.recommendedServices.map((rec) => (
                <Link
                  key={rec.slug}
                  href={`/services/${rec.slug}`}
                  className="p-5 bg-white rounded-xl border border-border hover:border-brand-500 transition-colors flex items-center justify-between group"
                >
                  <span className="text-sm font-bold text-foreground group-hover:text-brand-600">{rec.title}</span>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Conversion CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Want to implement {sol.title}?
              </h3>
              <p className="text-sm text-[#8C90A0]">
                We provide a straightforward technical assessment without sales pressure.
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
