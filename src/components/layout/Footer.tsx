"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { servicesData } from "@/data/services";

interface FooterProps {
  onOpenContact?: (service?: string) => void;
}

export default function Footer({ onOpenContact }: FooterProps = {}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0B0D] border-t border-[#1C1E24] pt-20 pb-12 text-sm text-[#9CA3AF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-[#1E2028]">
          
          {/* Brand Info & Mission */}
          <div className="lg:col-span-4 space-y-5">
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

            <p className="text-[13px] text-[#9CA3AF] max-w-sm leading-relaxed">
              Business technology, enterprise ERP systems, and custom software engineered for growing and mid-market companies. Built around your operational workflows.
            </p>

            <div className="pt-1 space-y-2 text-[12.5px] text-[#9CA3AF]">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <span>Bengaluru, Karnataka, India · Global Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <a
                  href="mailto:advisory@vipani.visprisca.com"
                  className="text-white/90 hover:text-white transition-colors inline-flex items-center"
                >
                  <span>advisory@vipani.visprisca.com</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-70" />
                </a>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="https://visprisca.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs text-[#9CA3AF] hover:text-white transition-colors"
              >
                <span>A VisPrisca technology company</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Services
            </div>
            <ul className="space-y-2.5">
              {servicesData.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-[13px] text-[#9CA3AF] hover:text-white transition-colors"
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
            <ul className="space-y-2.5 text-[13px]">
              <li><Link href="/solutions/business-process-automation" className="text-[#9CA3AF] hover:text-white transition-colors">Process Automation</Link></li>
              <li><Link href="/solutions/business-management" className="text-[#9CA3AF] hover:text-white transition-colors">Business Management</Link></li>
              <li><Link href="/solutions/digital-transformation" className="text-[#9CA3AF] hover:text-white transition-colors">Digital Transformation</Link></li>
              <li><Link href="/solutions/operational-efficiency" className="text-[#9CA3AF] hover:text-white transition-colors">Operational Efficiency</Link></li>
              <li><Link href="/solutions/inventory-supply-chain" className="text-[#9CA3AF] hover:text-white transition-colors">Inventory & Supply Chain</Link></li>
              <li><Link href="/solutions/customer-management" className="text-[#9CA3AF] hover:text-white transition-colors">Customer Management</Link></li>
              <li><Link href="/solutions/digital-commerce" className="text-[#9CA3AF] hover:text-white transition-colors">Digital Commerce</Link></li>
              <li><Link href="/solutions/data-reporting" className="text-[#9CA3AF] hover:text-white transition-colors">Data & Reporting</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Resources
            </div>
            <ul className="space-y-2.5 text-[13px]">
              <li><Link href="/resources" className="text-[#9CA3AF] hover:text-white transition-colors">Resource Hub</Link></li>
              <li><Link href="/resources/documentation" className="text-[#9CA3AF] hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="/resources/developers" className="text-[#9CA3AF] hover:text-white transition-colors">Developer APIs</Link></li>
              <li><Link href="/resources/blog" className="text-[#9CA3AF] hover:text-white transition-colors">Articles & Insights</Link></li>
              <li><Link href="/resources/tutorials" className="text-[#9CA3AF] hover:text-white transition-colors">Technical Tutorials</Link></li>
              <li><Link href="/resources/videos" className="text-[#9CA3AF] hover:text-white transition-colors">Video Walkthroughs</Link></li>
              <li><Link href="/resources/faqs" className="text-[#9CA3AF] hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/resources/glossary" className="text-[#9CA3AF] hover:text-white transition-colors">Tech Glossary</Link></li>
              <li><Link href="/tools" className="text-[#9CA3AF] hover:text-white transition-colors">Free Calculators</Link></li>
            </ul>
          </div>

          {/* Platform & Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Company
            </div>
            <ul className="space-y-2.5 text-[13px]">
              <li><Link href="/platform" className="text-[#9CA3AF] hover:text-white transition-colors">Platform Ecosystem</Link></li>
              <li><Link href="/features" className="text-[#9CA3AF] hover:text-white transition-colors">Capabilities Catalog</Link></li>
              <li><Link href="/pricing" className="text-[#9CA3AF] hover:text-white transition-colors">Pricing & Scope</Link></li>
              <li><Link href="/customers" className="text-[#9CA3AF] hover:text-white transition-colors">Customers & Sectors</Link></li>
              <li><Link href="/partners" className="text-[#9CA3AF] hover:text-white transition-colors">Partners</Link></li>
              <li><Link href="/support" className="text-[#9CA3AF] hover:text-white transition-colors">Support & SLA</Link></li>
              <li><Link href="/about" className="text-[#9CA3AF] hover:text-white transition-colors">About Vipani</Link></li>
              <li>
                {onOpenContact ? (
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className="text-white font-medium hover:text-blue-400 transition-colors"
                  >
                    Start a Conversation →
                  </button>
                ) : (
                  <Link href="/contact" className="text-white font-medium hover:text-blue-400 transition-colors">
                    Start a Conversation →
                  </Link>
                )}
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B7280] gap-4">
          <div>
            © {currentYear} Vipani · A VisPrisca company.
          </div>
          <div className="flex items-center space-x-6">
            <a href="https://visprisca.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              visprisca.com
            </a>
            <a href="https://ads.visprisca.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              ads.visprisca.com
            </a>
            <Link href="/support" className="hover:text-white transition-colors">
              Support & SLA
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
