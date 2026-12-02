"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { servicesData } from "@/data/services";
import { solutionsData } from "@/data/solutions";
import { industriesData } from "@/data/industries";

interface NavbarProps {
  onOpenContact?: (service?: string) => void;
}

type NavLink = { name: string; href: string; desc?: string };
type MenuKey = "services" | "solutions" | "industries" | "resources" | "company";

const resourceGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Learn",
    links: [
      { name: "Resource Hub", href: "/resources", desc: "Central library & search" },
      { name: "Articles & Insights", href: "/resources/blog", desc: "Practical technology essays" },
      { name: "E-books & Guides", href: "/resources/ebooks", desc: "In-depth planning playbooks" },
      { name: "Technical Tutorials", href: "/resources/tutorials", desc: "Step-by-step technical guides" },
      { name: "Operational Use Cases", href: "/resources/use-cases", desc: "Real-world problem to solution" },
      { name: "Business Tech Glossary", href: "/resources/glossary", desc: "Essential terms explained" },
    ],
  },
  {
    title: "Watch & Train",
    links: [
      { name: "Video Walkthroughs", href: "/resources/videos", desc: "Software & dashboard demos" },
      { name: "Short Video Explainers", href: "/resources/short-videos", desc: "1-minute concept explainers" },
      { name: "Webinars & Workshops", href: "/resources/webinars", desc: "Technical strategy sessions" },
      { name: "Technology Podcasts", href: "/resources/podcasts", desc: "Discussions on software craft" },
      { name: "Training Programs", href: "/resources/training", desc: "Team onboarding & enablement" },
      { name: "SDR Training Course", href: "/resources/sdr-course", desc: "Sales development curriculum" },
    ],
  },
  {
    title: "Docs & Tools",
    links: [
      { name: "User Documentation", href: "/resources/documentation", desc: "Guides & setup manuals" },
      { name: "Developer Docs & APIs", href: "/resources/developers", desc: "Webhooks & architecture" },
      { name: "FAQs", href: "/resources/faqs", desc: "Common questions answered" },
      { name: "CRM for Everyone Guide", href: "/resources/crm-guide", desc: "Vendor-neutral CRM guide" },
      { name: "Compare CRM Options", href: "/resources/compare-crm", desc: "Architectural comparison" },
      { name: "Release Notes", href: "/resources/release-notes", desc: "Platform updates & fixes" },
      { name: "Newsletters", href: "/resources/newsletters", desc: "Monthly technology briefings" },
    ],
  },
];

const companyLinks: NavLink[] = [
  { name: "About Vipani", href: "/about", desc: "Who we are and how we work" },
  { name: "Platform", href: "/platform", desc: "How our delivery platform fits together" },
  { name: "Features", href: "/features", desc: "Capabilities across every build" },
  { name: "Customers", href: "/customers", desc: "Businesses we work with" },
  { name: "Partner Program", href: "/partners", desc: "Grow with Vipani" },
  { name: "Security", href: "/security", desc: "How we protect your data" },
  { name: "Support Plans", href: "/support", desc: "Post-launch care & SLAs" },
  { name: "Contact", href: "/contact", desc: "Talk to our team" },
];

const sectionPrefixes: Record<MenuKey, string[]> = {
  services: ["/services"],
  solutions: ["/solutions"],
  industries: ["/industries", "/customers"],
  resources: ["/resources"],
  company: ["/about", "/platform", "/features", "/partners", "/security", "/support", "/contact"],
};

const dropdownMotion = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 6 },
  transition: { duration: 0.15, ease: "easeOut" as const },
};

export default function Navbar({ onOpenContact }: NavbarProps) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<MenuKey | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const isSectionActive = (key: MenuKey) => sectionPrefixes[key].some((p) => isActivePath(p));

  const closeAll = useCallback(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setMobileSection(null);
  }, []);

  // Solid background once the page scrolls (also checks the position on first load).
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // Escape closes everything; clicking outside closes desktop dropdowns.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setActiveDropdown(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [closeAll]);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const openOnHover = (key: MenuKey) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(key);
  };

  const closeOnLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 180);
  };

  // Mouse users already opened the menu by hovering, so a click keeps it open.
  // Keyboard and touch users toggle it with the click.
  const lastPointerType = useRef<string>("");
  const handleTriggerClick = (key: MenuKey, e: React.MouseEvent) => {
    const isMouseClick = e.detail > 0 && lastPointerType.current === "mouse";
    setActiveDropdown((current) => (isMouseClick ? key : current === key ? null : key));
  };

  const handleConsultation = (e: React.MouseEvent) => {
    if (onOpenContact) {
      e.preventDefault();
      closeAll();
      onOpenContact();
    }
  };

  const triggerClass = (key: MenuKey) =>
    `flex items-center space-x-1 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded ${
      isSectionActive(key) || activeDropdown === key ? "text-foreground" : "hover:text-foreground"
    }`;

  const renderTrigger = (id: MenuKey, label: string) => (
    <button
      type="button"
      className={triggerClass(id)}
      aria-expanded={activeDropdown === id}
      aria-haspopup="true"
      aria-controls={`nav-menu-${id}`}
      onPointerDown={(e) => {
        lastPointerType.current = e.pointerType;
      }}
      onClick={(e) => handleTriggerClick(id, e)}
    >
      <span>{label}</span>
      <ChevronDown
        className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === id ? "rotate-180" : ""}`}
      />
      {isSectionActive(id) && (
        <span className="sr-only">(current section)</span>
      )}
    </button>
  );

  const panelBase =
    "absolute top-full mt-1 bg-white rounded-xl shadow-xl border border-border p-6 normal-case font-sans z-50";

  const itemClass = (href: string) =>
    `p-2.5 rounded-lg transition-colors group flex flex-col ${
      isActivePath(href) ? "bg-brand-50" : "hover:bg-[#F7F8FA]"
    }`;

  const mobileLinkClass = (href: string) =>
    `block py-2 px-3 rounded-lg text-sm transition-colors ${
      isActivePath(href) ? "bg-brand-50 text-brand-600 font-semibold" : "text-foreground hover:bg-[#F7F8FA]"
    }`;

  const mobileSections: { key: MenuKey; label: string; links: NavLink[] }[] = [
    {
      key: "services",
      label: "Services",
      links: [
        { name: "All Services", href: "/services" },
        ...servicesData.map((s) => ({ name: s.title, href: `/services/${s.slug}` })),
      ],
    },
    {
      key: "solutions",
      label: "Solutions",
      links: solutionsData.map((s) => ({ name: s.title, href: `/solutions/${s.slug}` })),
    },
    {
      key: "industries",
      label: "Industries",
      links: [
        ...industriesData.map((i) => ({ name: i.name, href: `/industries/${i.slug}` })),
        { name: "Customers", href: "/customers" },
      ],
    },
    {
      key: "resources",
      label: "Resources",
      links: resourceGroups.flatMap((g) => g.links),
    },
    { key: "company", label: "Company", links: companyLinks },
  ];

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || activeDropdown ? "glass-nav border-b border-border/80 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            {/* Brand */}
            <Link href="/" className="flex items-center space-x-2.5 group shrink-0" aria-label="Vipani homepage">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-[#101114] flex items-center justify-center p-0.5 shrink-0 shadow-subtle">
                <img src="/logo.png" alt="" width={32} height={32} className="w-full h-full object-contain" />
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

            {/* Desktop navigation */}
            <nav
              aria-label="Main"
              className="hidden xl:flex items-center space-x-7 text-[13.5px] font-medium text-[#525560]"
            >
              {/* Home */}
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={`py-2 transition-colors ${pathname === "/" ? "text-foreground" : "hover:text-foreground"}`}
              >
                Home
              </Link>

              {/* Services */}
              <div className="relative" onMouseEnter={() => openOnHover("services")} onMouseLeave={closeOnLeave}>
                {renderTrigger("services", "Services")}
                <AnimatePresence>
                  {activeDropdown === "services" && (
                    <motion.div
                      id="nav-menu-services"
                      {...dropdownMotion}
                      className={`${panelBase} left-0 w-[580px] grid grid-cols-2 gap-2`}
                    >
                      <div className="col-span-2 pb-2 mb-1 border-b border-border flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                        <span>All Services ({servicesData.length})</span>
                        <Link href="/services" className="text-brand-600 hover:text-brand-700 font-semibold flex items-center">
                          <span>Services Overview</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                      {servicesData.map((svc) => (
                        <Link key={svc.slug} href={`/services/${svc.slug}`} className={itemClass(`/services/${svc.slug}`)}>
                          <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                            <span>{svc.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                          </div>
                          <span className="text-xs text-muted line-clamp-1 mt-0.5 font-normal">{svc.tagline}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Solutions */}
              <div className="relative" onMouseEnter={() => openOnHover("solutions")} onMouseLeave={closeOnLeave}>
                {renderTrigger("solutions", "Solutions")}
                <AnimatePresence>
                  {activeDropdown === "solutions" && (
                    <motion.div
                      id="nav-menu-solutions"
                      {...dropdownMotion}
                      className={`${panelBase} left-0 w-[600px] grid grid-cols-2 gap-2`}
                    >
                      <div className="col-span-2 pb-2 mb-1 border-b border-border font-mono text-xs uppercase tracking-wider text-muted">
                        Solutions by Business Challenge
                      </div>
                      {solutionsData.map((sol) => (
                        <Link key={sol.slug} href={`/solutions/${sol.slug}`} className={itemClass(`/solutions/${sol.slug}`)}>
                          <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                            <span>{sol.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                          </div>
                          <span className="text-xs text-muted line-clamp-1 mt-0.5 font-normal">{sol.problemStatement}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industries */}
              <div className="relative" onMouseEnter={() => openOnHover("industries")} onMouseLeave={closeOnLeave}>
                {renderTrigger("industries", "Industries")}
                <AnimatePresence>
                  {activeDropdown === "industries" && (
                    <motion.div
                      id="nav-menu-industries"
                      {...dropdownMotion}
                      className={`${panelBase} left-0 w-[520px] grid grid-cols-2 gap-2`}
                    >
                      <div className="col-span-2 pb-2 mb-1 border-b border-border flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                        <span>Industry Verticals</span>
                        <Link href="/customers" className="text-brand-600 hover:text-brand-700 font-semibold flex items-center">
                          <span>Customers Overview</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                      {industriesData.map((ind) => (
                        <Link key={ind.slug} href={`/industries/${ind.slug}`} className={itemClass(`/industries/${ind.slug}`)}>
                          <div className="text-sm font-semibold text-foreground group-hover:text-brand-600 flex items-center justify-between">
                            <span>{ind.name}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-600" />
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Resources */}
              <div className="relative" onMouseEnter={() => openOnHover("resources")} onMouseLeave={closeOnLeave}>
                {renderTrigger("resources", "Resources")}
                <AnimatePresence>
                  {activeDropdown === "resources" && (
                    <motion.div
                      id="nav-menu-resources"
                      {...dropdownMotion}
                      className={`${panelBase} -left-40 w-[760px]`}
                    >
                      <div className="pb-2 mb-3 border-b border-border flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                        <span>Resource Center</span>
                        <Link href="/resources" className="text-brand-600 hover:text-brand-700 font-semibold flex items-center">
                          <span>View All Resources</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {resourceGroups.map((group) => (
                          <div key={group.title} className="flex flex-col gap-0.5">
                            <div className="px-2 pb-1 text-[10.5px] font-mono uppercase tracking-wider text-muted-dark">
                              {group.title}
                            </div>
                            {group.links.map((res) => (
                              <Link
                                key={res.href}
                                href={res.href}
                                className={`p-2 rounded-lg transition-colors group flex flex-col ${
                                  isActivePath(res.href) && res.href !== "/resources" ? "bg-brand-50" : "hover:bg-[#F7F8FA]"
                                }`}
                              >
                                <span className="text-xs font-semibold text-foreground group-hover:text-brand-600">{res.name}</span>
                                <span className="text-[11px] text-muted truncate font-normal">{res.desc}</span>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Company */}
              <div className="relative" onMouseEnter={() => openOnHover("company")} onMouseLeave={closeOnLeave}>
                {renderTrigger("company", "Company")}
                <AnimatePresence>
                  {activeDropdown === "company" && (
                    <motion.div
                      id="nav-menu-company"
                      {...dropdownMotion}
                      className={`${panelBase} right-0 w-[480px] grid grid-cols-2 gap-2`}
                    >
                      {companyLinks.map((l) => (
                        <Link key={l.href} href={l.href} className={itemClass(l.href)}>
                          <span className="text-sm font-semibold text-foreground group-hover:text-brand-600">{l.name}</span>
                          <span className="text-xs text-muted line-clamp-1 mt-0.5 font-normal">{l.desc}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Pricing */}
              <Link
                href="/pricing"
                aria-current={isActivePath("/pricing") ? "page" : undefined}
                className={`py-2 transition-colors ${isActivePath("/pricing") ? "text-foreground" : "hover:text-foreground"}`}
              >
                Pricing
              </Link>
            </nav>

            {/* Right-side actions */}
            <div className="flex items-center space-x-3 shrink-0">
              <Link
                href="/tools"
                aria-current={isActivePath("/tools") ? "page" : undefined}
                className={`hidden lg:inline-flex items-center text-[13.5px] font-medium px-2 py-1.5 transition-colors ${
                  isActivePath("/tools") ? "text-foreground" : "text-[#525560] hover:text-foreground"
                }`}
              >
                Free Tools
              </Link>

              <Link
                href="/contact"
                onClick={handleConsultation}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#101114] text-white text-[13px] font-medium hover:bg-brand-600 transition-colors shadow-subtle"
              >
                Get a Consultation
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="xl:hidden p-2 text-foreground hover:bg-[#F7F8FA] rounded-lg border border-border transition-colors shrink-0"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              className="absolute inset-0 bg-[#101114]/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.aside
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.22, ease: "easeOut" }}
              className="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
                  <div className="w-7 h-7 rounded-md overflow-hidden bg-[#101114] p-0.5">
                    <img src="/logo.png" alt="" width={28} height={28} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-base font-bold tracking-tight font-display">Vipani</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-lg hover:bg-[#F7F8FA]"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-3">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={pathname === "/" ? "page" : undefined}
                  className={`${mobileLinkClass("/")} text-[15px] font-semibold mb-1`}
                >
                  Home
                </Link>
                {mobileSections.map((section) => {
                  const open = mobileSection === section.key;
                  return (
                    <div key={section.key} className="border-b border-border-subtle last:border-b-0">
                      <button
                        type="button"
                        onClick={() => setMobileSection(open ? null : section.key)}
                        aria-expanded={open}
                        className={`w-full flex items-center justify-between px-3 py-3 text-[15px] font-semibold ${
                          isSectionActive(section.key) ? "text-brand-600" : "text-foreground"
                        }`}
                      >
                        <span>{section.label}</span>
                        <ChevronDown className={`w-4 h-4 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3 pl-2 space-y-0.5">
                              {section.links.map((l) => (
                                <Link
                                  key={l.href}
                                  href={l.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  aria-current={isActivePath(l.href) ? "page" : undefined}
                                  className={mobileLinkClass(l.href)}
                                >
                                  {l.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="pt-2 space-y-0.5">
                  <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className={`${mobileLinkClass("/pricing")} text-[15px] font-semibold`}>
                    Pricing
                  </Link>
                  <Link href="/tools" onClick={() => setMobileMenuOpen(false)} className={`${mobileLinkClass("/tools")} text-[15px] font-semibold`}>
                    Free Tools
                  </Link>
                </div>
              </nav>

              <div className="p-4 border-t border-border">
                <Link
                  href="/contact"
                  onClick={(e) => {
                    handleConsultation(e);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center py-3 rounded-lg bg-foreground text-white text-sm font-medium hover:bg-brand-600 transition-colors"
                >
                  Get a Consultation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
