"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X, ArrowUpRight, Search } from "lucide-react";
import { servicesData } from "@/data/services";
import { solutionsData } from "@/data/solutions";
import { industriesData } from "@/data/industries";

interface NavbarProps {
  onOpenContact?: (service?: string) => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const resourceLinks = [
    { name: "Resource Hub", href: "/resources", desc: "Central library & search" },
    { name: "User Documentation", href: "/resources/documentation", desc: "Guides & setup manuals" },
    { name: "Developer Docs & APIs", href: "/resources/developers", desc: "Webhooks & architecture" },
    { name: "Frequently Asked Questions", href: "/resources/faqs", desc: "Common questions answered" },
    { name: "Articles & Insights", href: "/resources/blog", desc: "Practical technology essays" },
    { name: "E-books & Guides", href: "/resources/ebooks", desc: "In-depth planning playbooks" },
    { name: "Interactive Free Tools", href: "/tools", desc: "Cost & ROI calculators" },
    { name: "Video Walkthroughs", href: "/resources/videos", desc: "Software & dashboard demos" },
    { name: "Short Video Explainers", href: "/resources/short-videos", desc: "1-minute concept explainers" },
    { name: "Operational Use Cases", href: "/resources/use-cases", desc: "Real-world problem to solution" },
    { name: "Technical Tutorials", href: "/resources/tutorials", desc: "Step-by-step technical guides" },
    { name: "SDR Training Course", href: "/resources/sdr-course", desc: "Sales development curriculum" },
    { name: "Webinars & Workshops", href: "/resources/webinars", desc: "Technical strategy sessions" },
    { name: "Technology Podcasts", href: "/resources/podcasts", desc: "Discussions on software craft" },
    { name: "Business Tech Glossary", href: "/resources/glossary", desc: "Essential terms explained" },
    { name: "CRM for Everyone Guide", href: "/resources/crm-guide", desc: "Vendor-neutral CRM guide" },
    { name: "Compare CRM Options", href: "/resources/compare-crm", desc: "Architectural comparison" },
    { name: "Release Notes", href: "/resources/release-notes", desc: "Platform updates & fixes" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-nav border-b border-border/80 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Identity */}
            <Link
              href="/"
              className="flex items-center space-x-2.5 group shrink-0"
              aria-label="Vipani homepage"
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-[#101114] flex items-center justify-center p-0.5 shrink-0 shadow-xs">
                <img
                  src="/logo.png"
                  alt="Vipani Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[17px] font-bold tracking-tight text-foreground font-display leading-none">
                  Vipani
                </span>
                <span className="text-[9.5px] tracking-[0.14em] text-muted uppercase font-medium mt-0.5">
                  VisPrisca
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links with Mega Menus */}
            <nav className="hidden xl:flex items-center space-x-7 text-[13.5px] font-medium text-[#525560]">
              {/* Services Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="flex items-center space-x-1 hover:text-foreground transition-colors focus:outline-none">
                  <span>Services</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === "services" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "services" && (
                  <div className="absolute top-full left-0 w-[580px] bg-white rounded-xl shadow-xl border border-border p-6 grid grid-cols-2 gap-4 animate-in fade-in duration-150 normal-case font-sans">
                    <div className="col-span-2 pb-2 border-b border-border flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                      <span>All Services ({servicesData.length})</span>
                      <Link href="/services" className="text-brand-600 hover:text-brand-700 font-semibold flex items-center">
                        <span>Services Overview</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                    {servicesData.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        className="p-2.5 rounded-lg hover:bg-[#F7F8FA] transition-colors group flex flex-col"
                      >
                        <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                          <span>{svc.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                        </div>
                        <span className="text-xs text-muted line-clamp-1 mt-0.5 font-normal">{svc.tagline}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Solutions Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => handleMouseEnter("solutions")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="flex items-center space-x-1 hover:text-foreground transition-colors focus:outline-none">
                  <span>Solutions</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === "solutions" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "solutions" && (
                  <div className="absolute top-full left-0 w-[600px] bg-white rounded-xl shadow-xl border border-border p-6 grid grid-cols-2 gap-3 animate-in fade-in duration-150 normal-case font-sans">
                    <div className="col-span-2 pb-2 border-b border-border font-mono text-xs uppercase tracking-wider text-muted">
                      Solutions by Business Challenge
                    </div>
                    {solutionsData.map((sol) => (
                      <Link
                        key={sol.slug}
                        href={`/solutions/${sol.slug}`}
                        className="p-2.5 rounded-lg hover:bg-[#F7F8FA] transition-colors group flex flex-col"
                      >
                        <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                          <span>{sol.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                        </div>
                        <span className="text-xs text-muted line-clamp-1 mt-0.5 font-normal">{sol.problemStatement}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => handleMouseEnter("industries")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="flex items-center space-x-1 hover:text-foreground transition-colors focus:outline-none">
                  <span>Industries</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === "industries" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "industries" && (
                  <div className="absolute top-full left-0 w-[520px] bg-white rounded-xl shadow-xl border border-border p-6 grid grid-cols-2 gap-3 animate-in fade-in duration-150 normal-case font-sans">
                    <div className="col-span-2 pb-2 border-b border-border flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                      <span>Industry Verticals</span>
                      <Link href="/customers" className="text-brand-600 hover:text-brand-700 font-semibold flex items-center">
                        <span>Customers Overview</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                    {industriesData.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        className="p-2.5 rounded-lg hover:bg-[#F7F8FA] transition-colors group flex flex-col"
                      >
                        <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                          <span>{ind.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Resources Mega Menu */}
              <div
                className="relative py-2"
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="flex items-center space-x-1 hover:text-foreground transition-colors focus:outline-none">
                  <span>Resources</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === "resources" ? "rotate-180" : ""}`} />
                </button>

                {activeDropdown === "resources" && (
                  <div className="absolute top-full right-0 w-[720px] bg-white rounded-xl shadow-xl border border-border p-6 grid grid-cols-3 gap-3 animate-in fade-in duration-150 normal-case font-sans">
                    <div className="col-span-3 pb-2 border-b border-border flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                      <span>Resource Center</span>
                      <Link href="/resources" className="text-brand-600 hover:text-brand-700 font-semibold flex items-center">
                        <span>View All Resources</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                    {resourceLinks.slice(0, 12).map((res) => (
                      <Link
                        key={res.name}
                        href={res.href}
                        className="p-2 rounded-lg hover:bg-[#F7F8FA] transition-colors group flex flex-col"
                      >
                        <span className="text-xs font-semibold text-foreground group-hover:text-brand-600">
                          {res.name}
                        </span>
                        <span className="text-[11px] text-muted truncate font-normal">{res.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* About */}
              <Link href="/about" className="hover:text-foreground transition-colors py-2">
                About
              </Link>
            </nav>

            {/* Right Action CTAs */}
            <div className="flex items-center space-x-4">
              <Link
                href="/tools"
                className="hidden lg:inline-flex items-center text-[13.5px] font-medium text-[#525560] hover:text-foreground transition-colors px-2 py-1.5"
              >
                Free Tools
              </Link>

              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#101114] text-white text-[13px] font-medium hover:bg-brand-600 transition-colors shadow-subtle"
              >
                <span>Get a Consultation</span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 text-foreground hover:bg-[#F7F8FA] rounded-lg border border-border transition-colors shrink-0"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-[#101114]/50 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed top-16 left-4 right-4 max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-border p-6 flex flex-col overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border font-mono text-xs uppercase text-muted tracking-widest">
              <span>Menu Navigation</span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X className="w-4 h-4 text-muted" />
              </button>
            </div>

            <div className="space-y-4 text-sm font-medium">
              <div>
                <div className="text-xs font-mono uppercase text-muted mb-1">Services</div>
                <div className="grid grid-cols-1 gap-1 pl-2 border-l-2 border-border">
                  {servicesData.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 text-foreground hover:text-brand-600 text-xs"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-mono uppercase text-muted mb-1">Company & Resources</div>
                <div className="grid grid-cols-2 gap-1.5 pl-2 border-l-2 border-border text-xs">
                  <Link href="/resources" onClick={() => setMobileMenuOpen(false)} className="py-1 text-foreground hover:text-brand-600">
                    Resources Hub
                  </Link>
                  <Link href="/tools" onClick={() => setMobileMenuOpen(false)} className="py-1 text-foreground hover:text-brand-600">
                    Free Tools
                  </Link>
                  <Link href="/customers" onClick={() => setMobileMenuOpen(false)} className="py-1 text-foreground hover:text-brand-600">
                    Customers
                  </Link>
                  <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="py-1 text-foreground hover:text-brand-600">
                    About Vipani
                  </Link>
                  <Link href="/partners" onClick={() => setMobileMenuOpen(false)} className="py-1 text-foreground hover:text-brand-600">
                    Partner Program
                  </Link>
                  <Link href="/support" onClick={() => setMobileMenuOpen(false)} className="py-1 text-foreground hover:text-brand-600">
                    Support Plans
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors"
              >
                <span>Get a Consultation</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
