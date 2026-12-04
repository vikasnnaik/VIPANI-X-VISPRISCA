import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Code, Layers, Cpu, Users, Building2, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = buildMetadata({
  title: "About Vipani | Business Technology Company in Bengaluru",
  description:
    "Vipani, a Visprisca company in Bengaluru, builds ERP, websites, custom software and growth marketing for businesses in India and worldwide.",
  path: "/about",
});

const principles = [
  {
    icon: Code,
    title: "Sovereign Intellectual Property",
    description:
      "We build systems that you own. Every line of custom code, database migration script, and design token is delivered to your repositories with zero proprietary runtime lock-in.",
  },
  {
    icon: Layers,
    title: "Single-Ledger Operational Truth",
    description:
      "Running a modern business on 15 disconnected SaaS tools creates administrative chaos. We unify accounting, inventory, CRM, and fulfillment around disciplined, authoritative ledgers.",
  },
  {
    icon: Users,
    title: "Field-Tested Human Ergonomics",
    description:
      "Software is only as good as the operator's willingness to use it. We strip away administrative clutter to build interfaces that warehouse staff, field reps, and accountants actually respect.",
  },
  {
    icon: ShieldCheck,
    title: "Engineering Without Grandstanding",
    description:
      "No inflated jargon, no fake statistics, and no artificial complexity. We operate with radical transparency on timelines, technology trade-offs, and fixed-price milestones.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              About Vipani
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mt-4 mb-6">
              Engineering technology for businesses that{" "}
              <span className="text-gradient-accent">build and deliver.</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              Vipani is the business technology services brand of VisPrisca. We partner with growing and mid-market enterprises to modernize legacy operations, implement robust ERP foundations, and build custom digital platforms that last.
            </p>
          </div>
        </section>

        {/* Brand Genesis & VisPrisca Context */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-sm text-secondary leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                The Gap Between Enterprise Software and Real Business Operations
              </h2>
              <p>
                Too many commercial organizations are trapped between two frustrating extremes: rigid, astronomical enterprise software suites that take two years to implement, or flimsy point-solution SaaS apps that fracture data across dozens of monthly invoices.
              </p>
              <p>
                Vipani was created to provide a third way: disciplined, modern software engineering tailored to the actual physical and financial reality of operational businesses. Whether you are managing manufacturing bills of materials, coordinating multi-warehouse transfers, or launching a high-performance customer portal, we build systems designed for durability.
              </p>
              <div className="border-l-2 border-accent pl-4 py-1 text-foreground font-medium text-xs font-mono">
                "Technology should serve commercial momentum, not create an ongoing administrative toll."
              </div>
            </div>

            <div className="lg:col-span-5 border border-border rounded-xl p-8 bg-[#F7F8FA]">
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 rounded-lg bg-[#101114] flex items-center justify-center p-1 text-white">
                  <img src="/logo.png" alt="Vipani" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground font-display">
                    VisPrisca Ecosystem
                  </h3>
                  <span className="text-xs text-muted font-mono">Parent Company Structure</span>
                </div>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="p-3 bg-white rounded-lg border border-border">
                  <div className="font-bold text-foreground">VisPrisca</div>
                  <div className="text-muted text-[11px] mt-0.5">Parent technology group (visprisca.com)</div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-border">
                  <div className="font-bold text-foreground">VisPrisca AdTech</div>
                  <div className="text-muted text-[11px] mt-0.5">Sister platform for digital advertising (ads.visprisca.com)</div>
                </div>
                <div className="p-3 bg-white rounded-lg border-2 border-accent">
                  <div className="font-bold text-foreground flex items-center justify-between">
                    <span>Vipani</span>
                    <span className="text-accent text-[10px] uppercase tracking-wider">You Are Here</span>
                  </div>
                  <div className="text-muted text-[11px] mt-0.5">Business technology, ERP & digital transformation</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              Our Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display mt-2">
              How we approach engineering
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.title}
                  className="border border-border rounded-xl p-8 bg-card shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#101114] text-white flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground font-display mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Culture & Delivery Standard */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="border border-border rounded-xl p-8 sm:p-12 bg-[#101114] text-white">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                Delivery Standard
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display mt-3 mb-4">
                We believe in small, senior engineering teams over bloated advisory committees.
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed mb-8">
                When you work with Vipani, you collaborate directly with practitioners who understand database schemas, network topology, and accounting debits and credits. We measure success by whether your operations run faster and your balance sheet is stronger.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center text-xs font-mono uppercase px-6 py-3 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors font-semibold"
                >
                  Initiate Technical Consultation
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center text-xs font-mono uppercase px-6 py-3 rounded-lg border border-[#2E313A] text-white hover:bg-white/5 transition-colors font-semibold"
                >
                  Explore All Capabilities
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
