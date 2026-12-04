"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Globe,
  Code2,
  ShoppingBag,
  Workflow,
  Cloud,
  PenTool,
  LifeBuoy,
  Megaphone,
  Handshake,
  Users,
  KeyRound,
  FileCheck2,
  LineChart,
  Calculator,
  ClipboardCheck,
  Timer,
  Plus,
  Check,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactModal from "@/components/ContactModal";
import Reveal from "@/components/ui/Reveal";
import HeroOrbit from "@/components/home/HeroOrbit";
import { industriesData } from "@/data/industries";
import { homeFaqs } from "@/data/home";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    key: "build",
    eyebrow: "Build",
    title: "Websites and software that work as hard as you do.",
    color: "#2563EB",
    tint: "from-[#EEF3FF] to-white",
    services: [
      { name: "Website Development", href: "/services/website-development", icon: Globe },
      { name: "Custom Software", href: "/services/custom-software", icon: Code2 },
      { name: "E-commerce", href: "/services/ecommerce-development", icon: ShoppingBag },
      { name: "UI/UX Design", href: "/services/ui-ux-design", icon: PenTool },
    ],
  },
  {
    key: "run",
    eyebrow: "Run",
    title: "One connected system for the whole business.",
    color: "#7C3AED",
    tint: "from-[#F4F0FF] to-white",
    services: [
      { name: "ERP Solutions", href: "/services/erp-solutions", icon: Boxes },
      { name: "AI & Automation", href: "/services/ai-automation", icon: Workflow },
      { name: "Cloud & DevOps", href: "/services/cloud-devops", icon: Cloud },
      { name: "IT Consulting & Support", href: "/services/it-consulting", icon: LifeBuoy },
    ],
  },
  {
    key: "grow",
    eyebrow: "Grow",
    title: "Marketing that pays back — and proves it.",
    color: "#D97706",
    tint: "from-[#FFF6E8] to-white",
    services: [
      { name: "Meta Ads (Facebook & Instagram)", href: "/services/meta-ads", icon: Megaphone },
      { name: "Affiliate Marketing", href: "/services/affiliate-marketing", icon: Handshake },
    ],
  },
];

const trust = [
  { value: "10", label: "services, one accountable team" },
  { value: "100%", label: "code and data ownership" },
  { value: "Fixed", label: "scope and price before we start" },
  { value: "Global", label: "delivery from Bengaluru" },
];

const reasons = [
  { icon: Users, title: "One team, end to end.", text: "Strategy, build, launch, support and marketing — no hand-offs between agencies.", color: "#2563EB" },
  { icon: KeyRound, title: "You own everything.", text: "Your code, your data, your ad accounts. No lock-in, no per-seat fees.", color: "#7C3AED" },
  { icon: FileCheck2, title: "No surprise invoices.", text: "Fixed-scope, milestone-based proposals agreed before work begins.", color: "#0EA5E9" },
  { icon: LineChart, title: "Measured by results.", text: "Fewer manual hours, faster orders, lower cost per lead — tracked, not promised.", color: "#D97706" },
];

const steps = [
  { n: "01", title: "Discover", text: "A free call to understand your goals, systems and numbers." },
  { n: "02", title: "Plan", text: "A written scope, timeline and fixed proposal you can approve." },
  { n: "03", title: "Build", text: "Two-week milestones with live demos — you see progress, always." },
  { n: "04", title: "Launch & grow", text: "Go live, train your team, then support, optimise and scale." },
];

const tools = [
  { icon: Calculator, title: "Website cost estimator", text: "Price a new site in a minute.", href: "/tools/website-cost-estimator", color: "#0EA5E9" },
  { icon: Timer, title: "Automation ROI calculator", text: "See the hours you could win back.", href: "/tools/automation-roi-calculator", color: "#7C3AED" },
  { icon: ClipboardCheck, title: "ERP readiness check", text: "Score your readiness before you buy.", href: "/tools/erp-readiness-assessment", color: "#2563EB" },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6e6e73] mb-4">{children}</div>;
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-[2.4rem] sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-[-0.04em] leading-[1.02] text-[#1d1d1f] font-display ${className}`}>
      {children}
    </h2>
  );
}

function PrimaryButton({ children, onClick, href }: { children: React.ReactNode; onClick?: () => void; href?: string }) {
  const cls =
    "inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] text-white px-6 py-3.5 text-[15px] font-semibold hover:bg-black transition-colors shadow-[0_10px_30px_-12px_rgba(29,29,31,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2";
  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Visual mock-ups for the spotlights (pure CSS, no images needed)     */
/* ------------------------------------------------------------------ */

function ErpMock() {
  const bars = [38, 52, 46, 64, 58, 76, 88];
  return (
    <div className="relative rounded-[28px] bg-gradient-to-br from-[#EEF3FF] via-white to-[#F4F0FF] p-6 sm:p-8 border border-[#E6EAF5] overflow-hidden">
      <div className="rounded-2xl bg-white border border-[#E8EAF0] shadow-[0_30px_60px_-30px_rgba(37,99,235,0.35)] p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold text-[#6e6e73] uppercase tracking-wider">Business overview</div>
            <div className="text-2xl font-extrabold tracking-tight text-[#1d1d1f] mt-1">All departments, one view</div>
          </div>
          <span className="text-[11px] font-semibold text-[#2563EB] bg-[#EEF3FF] px-2.5 py-1 rounded-full">Live</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { k: "Finance", v: "Reconciled", c: "#2563EB" },
            { k: "Inventory", v: "In sync", c: "#7C3AED" },
            { k: "Orders", v: "Auto-billed", c: "#0EA5E9" },
          ].map((m) => (
            <div key={m.k} className="rounded-xl border border-[#EEF0F4] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[#6e6e73]">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.c }} />
                {m.k}
              </div>
              <div className="text-[13px] font-bold text-[#1d1d1f] mt-1">{m.v}</div>
            </div>
          ))}
        </div>
        <div className="mt-5 h-32 flex items-end gap-2.5">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-[#2563EB] to-[#60A5FA]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.09 }} />
          ))}
        </div>
      </div>
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-2xl bg-[#1d1d1f] text-white px-4 py-3 shadow-xl">
        <div className="text-[10px] text-white/60 uppercase tracking-wider">Month-end close</div>
        <div className="text-[15px] font-bold">Automated</div>
      </div>
    </div>
  );
}

function AdsMock() {
  return (
    <div className="relative rounded-[28px] bg-gradient-to-br from-[#FFF6E8] via-white to-[#EEF6FF] p-6 sm:p-8 border border-[#F1EADB] overflow-hidden">
      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-3 rounded-2xl bg-white border border-[#EEE8DC] shadow-[0_30px_60px_-30px_rgba(217,119,6,0.35)] p-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED]" />
            <div>
              <div className="text-[12px] font-bold text-[#1d1d1f] leading-none">Your brand</div>
              <div className="text-[10px] text-[#6e6e73] mt-0.5">Sponsored</div>
            </div>
          </div>
          <div className="mt-3 aspect-[4/3] rounded-xl bg-gradient-to-br from-[#FDE7C3] via-[#FCD9A8] to-[#C7D7FE] flex items-end p-3">
            <span className="text-[12px] font-bold text-[#1d1d1f] bg-white/85 rounded-full px-3 py-1">Shop now</span>
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-3">
          {[
            { k: "Leads", v: "↑ tracked", c: "#2563EB" },
            { k: "Cost / lead", v: "↓ optimised", c: "#D97706" },
            { k: "ROAS", v: "Reported weekly", c: "#7C3AED" },
          ].map((m) => (
            <div key={m.k} className="rounded-xl bg-white border border-[#EEE8DC] p-3">
              <div className="text-[10.5px] text-[#6e6e73]">{m.k}</div>
              <div className="text-[13px] font-bold" style={{ color: m.c }}>
                {m.v}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-2xl bg-white border border-[#EEE8DC] p-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-[#1d1d1f]">
          <Handshake className="w-4 h-4 text-[#D97706]" /> Affiliate partners
        </div>
        <div className="flex -space-x-2">
          {["#2563EB", "#7C3AED", "#0EA5E9", "#D97706"].map((c) => (
            <span key={c} className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: c }} />
          ))}
        </div>
        <span className="text-[11px] font-semibold text-[#6e6e73]">Paid per sale</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomeLanding() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState<string | undefined>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const openContact = (service?: string) => {
    setContactService(service);
    setContactOpen(true);
  };

  return (
    <main className="min-h-screen bg-white text-[#1d1d1f] antialiased">
      <Navbar onOpenContact={openContact} />

      {/* 1 — HERO ---------------------------------------------------- */}
      <section className="relative overflow-hidden bg-[#FBFBFD] pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_85%_10%,rgba(37,99,235,0.08),transparent_60%),radial-gradient(40rem_30rem_at_5%_90%,rgba(124,58,237,0.05),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 xl:col-span-6 text-center lg:text-left">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EF] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#424245]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                Vipani · a Visprisca company
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 text-[3rem] sm:text-[4.2rem] lg:text-[4.6rem] xl:text-[5.2rem] font-extrabold tracking-[-0.05em] leading-[0.95] font-display">
                Build <span className="text-[#2563EB]">smarter.</span>
                <br />
                Operate better.
                <br />
                Grow <span className="text-[#2563EB]">faster.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 text-[18px] sm:text-[20px] leading-[1.5] text-[#424245] max-w-xl mx-auto lg:mx-0">
                ERP, websites, custom software and growth marketing — designed, built and run by one team, so your business works as one.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <PrimaryButton onClick={() => openContact()}>
                  Book a free consultation <ArrowRight className="w-4 h-4" />
                </PrimaryButton>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-[15px] font-semibold text-[#1d1d1f] hover:text-[#2563EB] transition-colors"
                >
                  Explore services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6 xl:col-span-6">
            <HeroOrbit />
          </div>
        </div>

        {/* trust strip */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 lg:mt-20">
          <Reveal>
            <dl className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl bg-white border border-[#ECEDF2] divide-y lg:divide-y-0 lg:divide-x divide-[#ECEDF2] overflow-hidden">
              {trust.map((t, i) => (
                <div key={t.label} className={`p-6 sm:p-7 ${i % 2 === 1 ? "border-l border-[#ECEDF2] lg:border-l-0" : ""}`}>
                  <dt className="sr-only">{t.label}</dt>
                  <dd className="text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-[#1d1d1f]">{t.value}</dd>
                  <dd className="mt-1 text-[14px] text-[#6e6e73]">{t.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 2 — WHAT WE DO ---------------------------------------------- */}
      <section id="services" className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>What we do</Eyebrow>
            <SectionTitle>
              Build it. Run it. <span className="text-[#2563EB]">Grow it.</span>
            </SectionTitle>
            <p className="mt-5 text-[18px] text-[#424245] max-w-2xl">
              Ten services that fit together — pick one, or let one team handle all of it.
            </p>
          </Reveal>

          <div className="mt-14 grid lg:grid-cols-3 gap-5">
            {pillars.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.08}>
                <article className={`h-full rounded-[28px] bg-gradient-to-b ${p.tint} border border-[#ECEDF2] p-7 sm:p-8 flex flex-col`}>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-[13px] font-bold uppercase tracking-[0.16em]" style={{ color: p.color }}>
                      {p.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[26px] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#1d1d1f] font-display">{p.title}</h3>
                  <ul className="mt-7 space-y-2 flex-1">
                    {p.services.map((s) => {
                      const Icon = s.icon;
                      return (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            className="group flex items-center justify-between gap-3 rounded-2xl bg-white/80 hover:bg-white border border-transparent hover:border-[#E5E7EF] px-4 py-3.5 transition-all"
                          >
                            <span className="flex items-center gap-3">
                              <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${p.color}14`, color: p.color }}>
                                <Icon className="w-[18px] h-[18px]" />
                              </span>
                              <span className="text-[15px] font-semibold text-[#1d1d1f]">{s.name}</span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 text-[#86868b] group-hover:text-[#1d1d1f] transition-colors" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — SPOTLIGHTS ---------------------------------------------- */}
      <section className="py-24 lg:py-32 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <Eyebrow>ERP &amp; operations</Eyebrow>
              <SectionTitle>
                Every department.
                <br />
                <span className="text-[#2563EB]">One source of truth.</span>
              </SectionTitle>
              <p className="mt-6 text-[18px] text-[#424245] max-w-lg">
                Finance, inventory, sales and purchasing on one system — Odoo, ERPNext or custom-built around how you work.
              </p>
              <ul className="mt-7 space-y-3">
                {["Real-time stock and cash visibility", "Automatic billing and reconciliation", "Live in 8–14 weeks for most mid-sized teams"].map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[16px] text-[#1d1d1f]">
                    <span className="w-6 h-6 rounded-full bg-[#EEF3FF] text-[#2563EB] flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link href="/services/erp-solutions" className="mt-8 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#1d1d1f] hover:text-[#2563EB] transition-colors">
                Explore ERP solutions <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <ErpMock />
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal delay={0.1} className="lg:order-2">
              <Eyebrow>Growth marketing</Eyebrow>
              <SectionTitle>
                Ads that find buyers.
                <br />
                <span className="text-[#D97706]">Not just viewers.</span>
              </SectionTitle>
              <p className="mt-6 text-[18px] text-[#424245] max-w-lg">
                Facebook and Instagram campaigns and affiliate programs, connected to your website and CRM — so your ad spend is tracked to real leads and sales.
              </p>
              <ul className="mt-7 space-y-3">
                {["Pixel + Conversions API tracking", "Creative testing every week", "Affiliates paid only on validated sales"].map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[16px] text-[#1d1d1f]">
                    <span className="w-6 h-6 rounded-full bg-[#FFF3E0] text-[#D97706] flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/services/meta-ads" className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#1d1d1f] hover:text-[#2563EB] transition-colors">
                  Meta ads <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/services/affiliate-marketing" className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#1d1d1f] hover:text-[#2563EB] transition-colors">
                  Affiliate marketing <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal className="lg:order-1">
              <AdsMock />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 — WHY VIPANI ---------------------------------------------- */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>Why Vipani</Eyebrow>
            <SectionTitle>
              Less to manage.
              <br />
              <span className="text-[#2563EB]">More to show for it.</span>
            </SectionTitle>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.title} delay={i * 0.06}>
                  <div className="h-full rounded-[24px] bg-[#F5F5F7] p-7 hover:bg-[#F0F0F3] transition-colors">
                    <span className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm" style={{ color: r.color }}>
                      <Icon className="w-6 h-6" />
                    </span>
                    <h3 className="mt-6 text-[21px] font-extrabold tracking-[-0.02em] text-[#1d1d1f]">{r.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#424245]">{r.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5 — HOW IT WORKS -------------------------------------------- */}
      <section className="py-24 lg:py-32 bg-[#1d1d1f] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50rem_30rem_at_80%_0%,rgba(37,99,235,0.25),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/55 mb-4">How it works</div>
            <h2 className="text-[2.4rem] sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-[-0.04em] leading-[1.02] font-display">
              From first call to launch.
              <br />
              <span className="text-[#60A5FA]">Four clear steps.</span>
            </h2>
          </Reveal>
          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="h-full rounded-[24px] bg-white/[0.06] border border-white/10 p-7 backdrop-blur-sm">
                  <div className="text-[44px] font-extrabold tracking-[-0.05em] text-white/25 leading-none">{s.n}</div>
                  <h3 className="mt-6 text-[22px] font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 — INDUSTRIES ---------------------------------------------- */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal className="max-w-3xl">
              <Eyebrow>Industries</Eyebrow>
              <SectionTitle>
                Built around <span className="text-[#2563EB]">your industry.</span>
              </SectionTitle>
            </Reveal>
            <Reveal>
              <Link href="/customers" className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#1d1d1f] hover:text-[#2563EB] transition-colors">
                See who we work with <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {industriesData.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 4) * 0.05}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group h-full flex flex-col justify-between rounded-[22px] border border-[#ECEDF2] bg-[#FBFBFD] hover:bg-white hover:shadow-[0_20px_40px_-24px_rgba(16,24,40,0.25)] p-5 sm:p-6 min-h-[132px] transition-all"
                >
                  <span className="text-[16px] sm:text-[17px] font-bold tracking-tight text-[#1d1d1f] leading-snug">{ind.name}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#6e6e73] group-hover:text-[#2563EB] transition-colors">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — FREE TOOLS ---------------------------------------------- */}
      <section className="py-24 lg:py-28 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>Free tools</Eyebrow>
            <SectionTitle>
              Answers in a minute.
              <br />
              <span className="text-[#2563EB]">No sign-up.</span>
            </SectionTitle>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {tools.map((t, i) => {
              const Icon = t.icon;
              return (
                <Reveal key={t.href} delay={i * 0.06}>
                  <Link href={t.href} className="group h-full flex flex-col rounded-[24px] bg-white p-7 border border-[#ECEDF2] hover:shadow-[0_24px_50px_-28px_rgba(16,24,40,0.3)] transition-shadow">
                    <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${t.color}14`, color: t.color }}>
                      <Icon className="w-6 h-6" />
                    </span>
                    <h3 className="mt-6 text-[21px] font-extrabold tracking-[-0.02em]">{t.title}</h3>
                    <p className="mt-1.5 text-[15px] text-[#424245] flex-1">{t.text}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1d1d1f] group-hover:text-[#2563EB] transition-colors">
                      Try it free <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8 — FAQ (answer-first content for search & AI answers) ------ */}
      <section className="py-24 lg:py-32 bg-white" aria-labelledby="home-faq-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="home-faq-heading" className="text-[2.4rem] sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.02] font-display">
              Questions, <span className="text-[#2563EB]">answered.</span>
            </h2>
            <p className="mt-5 text-[17px] text-[#424245]">
              Can&apos;t find yours?{" "}
              <a href="mailto:contact@visprisca.com" className="font-semibold text-[#1d1d1f] underline underline-offset-4 hover:text-[#2563EB]">
                contact@visprisca.com
              </a>
            </p>
          </Reveal>
          <div className="lg:col-span-8 divide-y divide-[#E8E8ED] border-y border-[#E8E8ED]">
            {homeFaqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="w-full flex items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-[18px] sm:text-[20px] font-bold tracking-[-0.01em] text-[#1d1d1f]">{f.question}</span>
                      <span className={`shrink-0 w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>
                  {/* Answers stay in the HTML (only visually collapsed) so search and AI crawlers can read them. */}
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-12 text-[16px] leading-relaxed text-[#424245]">{f.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 — FINAL CTA ----------------------------------------------- */}
      <section className="pb-24 lg:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#EEF3FF] via-[#F7F5FF] to-[#FFF6E8] border border-[#E6EAF5] px-6 py-16 sm:px-12 sm:py-20 text-center">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2563EB]/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#D97706]/10 blur-3xl" />
              <h2 className="relative text-[2.4rem] sm:text-5xl lg:text-[4rem] font-extrabold tracking-[-0.045em] leading-[1] font-display">
                Ready when you are.
              </h2>
              <p className="relative mt-5 text-[18px] sm:text-[20px] text-[#424245] max-w-xl mx-auto">
                Tell us what you want to build or grow. We&apos;ll reply within one business day with clear next steps.
              </p>
              <div className="relative mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                <PrimaryButton onClick={() => openContact()}>
                  Book a free consultation <ArrowRight className="w-4 h-4" />
                </PrimaryButton>
                <a
                  href="mailto:contact@visprisca.com"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-[15px] font-semibold text-[#1d1d1f] hover:text-[#2563EB] transition-colors"
                >
                  contact@visprisca.com
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer onOpenContact={openContact} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} defaultService={contactService} />
    </main>
  );
}
