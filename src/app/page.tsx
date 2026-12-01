"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import ServicesSection from "@/components/ServicesSection";
import ERPShowcase from "@/components/ERPShowcase";
import DigitalShowcase from "@/components/DigitalShowcase";
import IndustriesSection from "@/components/IndustriesSection";
import ProcessSection from "@/components/ProcessSection";
import WhyVipaniSection from "@/components/WhyVipaniSection";
import PortfolioSection from "@/components/PortfolioSection";
import ToolsPreviewSection from "@/components/ToolsPreviewSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenContact = (service?: string) => {
    setSelectedService(service);
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    setSelectedService(undefined);
  };

  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-brand-500 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Section 2 — Hero */}
      <Hero onOpenContact={handleOpenContact} />

      {/* Section 3 — Intro / Value Proposition */}
      <IntroSection />

      {/* Section 4 — Services */}
      <ServicesSection onOpenContact={handleOpenContact} />

      {/* Section 5 — ERP Showcase (Connected Business Operations) */}
      <ERPShowcase onOpenContact={handleOpenContact} />

      {/* Section 6 — Website & Software Development Showcase */}
      <DigitalShowcase onOpenContact={handleOpenContact} />

      {/* Section 7 — Industries */}
      <IndustriesSection onOpenContact={handleOpenContact} />

      {/* Section 8 — Our Process */}
      <ProcessSection />

      {/* Section 9 — Why Vipani */}
      <WhyVipaniSection onOpenContact={handleOpenContact} />

      {/* Section 10 — Portfolio / Selected Work */}
      <PortfolioSection onOpenContact={handleOpenContact} />

      {/* Section 11 — Interactive Free Tools */}
      <ToolsPreviewSection />

      {/* Section 12 — Conversion CTA */}
      <CTASection onOpenContact={handleOpenContact} />

      {/* Section 12 — Footer */}
      <Footer onOpenContact={handleOpenContact} />

      {/* Interactive Contact & Advisory Consultation Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        defaultService={selectedService}
      />
    </main>
  );
}
