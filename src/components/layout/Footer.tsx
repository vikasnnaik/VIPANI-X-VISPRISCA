"use client";

import React from "react";
import Link from "next/link";
import FitWordmark from "@/components/ui/FitWordmark";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { servicesData } from "@/data/services";

interface FooterProps {
  onOpenContact?: (service?: string) => void;
}

export default function Footer({ onOpenContact }: FooterProps = {}) {
  return (
    <footer
      className="bg-[#000000] border-t border-white/15 text-sm text-white/70"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* Primary Navigation & Brand Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info & Mission — full-width row on top */}
          <div className="md:col-span-2 lg:col-span-12 space-y-5 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start pb-2">
            <div className="lg:col-span-6 space-y-5">
            <Link href="/" className="flex items-center space-x-3 group w-fit">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/10 border border-white/15 flex items-center justify-center p-0.5 shrink-0">
                <img
                  src="/logo.png"
                  alt="Vipani Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-display">
                Vipani
              </span>
            </Link>

            <p className="text-[13px] text-white/70 max-w-sm leading-relaxed">
              Business technology, enterprise ERP systems, custom software, and performance marketing for growing and mid-market companies. Built around your operational workflows.
            </p>
            </div>

            <div className="lg:col-span-6 space-y-4 lg:pt-2 lg:justify-self-end">
            <div className="space-y-2 text-[12.5px] text-white/70">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>Bengaluru, Karnataka, India · Global Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <a
                  href="mailto:contact@visprisca.com"
                  className="text-white hover:underline transition-colors inline-flex items-center"
                >
                  <span>contact@visprisca.com</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-75" />
                </a>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="https://visprisca.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs text-white/70 hover:text-white transition-colors"
              >
                <span>A VisPrisca technology company</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
            </div>
          </div>

          {/* Services Column — two sub-columns so it lines up with the others */}
          <div className="md:col-span-2 lg:col-span-6 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Services
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {servicesData.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-xs text-white/70 hover:text-white hover:underline transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Solutions
            </div>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/solutions/business-process-automation" className="text-white/70 hover:text-white hover:underline transition-colors">Process Automation</Link></li>
              <li><Link href="/solutions/business-management" className="text-white/70 hover:text-white hover:underline transition-colors">Business Management</Link></li>
              <li><Link href="/solutions/digital-transformation" className="text-white/70 hover:text-white hover:underline transition-colors">Digital Transformation</Link></li>
              <li><Link href="/solutions/operational-efficiency" className="text-white/70 hover:text-white hover:underline transition-colors">Operational Efficiency</Link></li>
              <li><Link href="/solutions/inventory-supply-chain" className="text-white/70 hover:text-white hover:underline transition-colors">Inventory &amp; Supply Chain</Link></li>
              <li><Link href="/solutions/customer-management" className="text-white/70 hover:text-white hover:underline transition-colors">Customer Management</Link></li>
              <li><Link href="/solutions/digital-commerce" className="text-white/70 hover:text-white hover:underline transition-colors">Digital Commerce</Link></li>
              <li><Link href="/solutions/data-reporting" className="text-white/70 hover:text-white hover:underline transition-colors">Data &amp; Reporting</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Resources
            </div>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/resources" className="text-white/70 hover:text-white hover:underline transition-colors">Resource Hub</Link></li>
              <li><Link href="/resources/documentation" className="text-white/70 hover:text-white hover:underline transition-colors">Documentation</Link></li>
              <li><Link href="/resources/developers" className="text-white/70 hover:text-white hover:underline transition-colors">Developer APIs</Link></li>
              <li><Link href="/resources/blog" className="text-white/70 hover:text-white hover:underline transition-colors">Articles &amp; Insights</Link></li>
              <li><Link href="/resources/tutorials" className="text-white/70 hover:text-white hover:underline transition-colors">Technical Tutorials</Link></li>
              <li><Link href="/resources/videos" className="text-white/70 hover:text-white hover:underline transition-colors">Video Walkthroughs</Link></li>
              <li><Link href="/resources/faqs" className="text-white/70 hover:text-white hover:underline transition-colors">FAQs</Link></li>
              <li><Link href="/resources/glossary" className="text-white/70 hover:text-white hover:underline transition-colors">Tech Glossary</Link></li>
              <li><Link href="/tools" className="text-white/70 hover:text-white hover:underline transition-colors">Free Calculators</Link></li>
            </ul>
          </div>

          {/* Platform & Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Company
            </div>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/platform" className="text-white/70 hover:text-white hover:underline transition-colors">Platform Ecosystem</Link></li>
              <li><Link href="/features" className="text-white/70 hover:text-white hover:underline transition-colors">Capabilities Catalog</Link></li>
              <li><Link href="/pricing" className="text-white/70 hover:text-white hover:underline transition-colors">Pricing &amp; Scope</Link></li>
              <li><Link href="/customers" className="text-white/70 hover:text-white hover:underline transition-colors">Customers &amp; Sectors</Link></li>
              <li><Link href="/partners" className="text-white/70 hover:text-white hover:underline transition-colors">Partners</Link></li>
              <li><Link href="/support" className="text-white/70 hover:text-white hover:underline transition-colors">Support &amp; SLA</Link></li>
              <li><Link href="/about" className="text-white/70 hover:text-white hover:underline transition-colors">About Vipani</Link></li>
              <li>
                {onOpenContact ? (
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className="text-white font-medium hover:underline transition-colors text-left"
                  >
                    Start a Conversation →
                  </button>
                ) : (
                  <Link href="/contact" className="text-white font-medium hover:underline transition-colors">
                    Start a Conversation →
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Subtle Horizontal Hairline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-white/15 w-full" />
      </div>

      {/* Oversized VisPrisca Signature Wordmark — always spans the full screen width */}
      <div className="w-full select-none px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        <FitWordmark
          text="VISPRISCA"
          className="font-display font-black uppercase text-white leading-[0.9] tracking-[-0.06em] pr-[0.06em] scale-y-[1.08] origin-bottom"
        />
      </div>

      {/* Bottom Legal & Copyright Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="text-center sm:text-left">
            <span>© 2026 Visprisca Private Limited. All rights reserved.</span>
          </div>

          <nav
            aria-label="Legal and contact links"
            className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2"
          >
            <Link href="/terms" className="hover:text-white transition-colors hover:underline">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors hover:underline">
              Privacy policy
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors hover:underline">
              Cookies policy
            </Link>
            <Link href="/security" className="hover:text-white transition-colors hover:underline">
              Security
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors hover:underline">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
