"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DashboardVideo from "@/components/videos/DashboardVideo";
import { dashboardVideos } from "@/data/videos";

export default function VideosPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const categories = ["All", "ERP", "Web", "Software", "E-commerce", "Automation", "DevOps"];

  const filteredVideos = dashboardVideos.filter((v) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "ERP") return v.category === "erp";
    if (selectedFilter === "Web") return v.category === "web";
    if (selectedFilter === "Software") return v.category === "software";
    if (selectedFilter === "E-commerce") return v.category === "ecommerce";
    if (selectedFilter === "Automation") return v.category === "automation";
    if (selectedFilter === "DevOps") return v.category === "devops";
    return true;
  });

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted flex items-center space-x-2">
              <Link href="/resources" className="hover:text-foreground">Resources</Link>
              <span>/</span>
              <span className="text-brand-600 font-semibold">Video Walkthroughs</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Real software walkthroughs & dashboard demonstrations.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We do not substitute static images for software demonstrations. Watch active walkthroughs and inspect live simulated interfaces across ERP inventory, headless web CMS, B2B wholesale ordering, and automated document extraction.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono transition-colors shrink-0 ${
                  selectedFilter === cat
                    ? "bg-foreground text-white font-medium"
                    : "bg-white text-muted hover:text-foreground border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Videos Grid */}
          <div className="space-y-12">
            {filteredVideos.map((video) => (
              <DashboardVideo key={video.id} video={video} />
            ))}
          </div>

          {/* Request Custom Demo */}
          <div className="p-8 bg-white rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-xl font-bold text-foreground font-display">
                Want a personalized walkthrough of your specific workflows?
              </h3>
              <p className="text-xs sm:text-sm text-muted">
                Our technology team can demonstrate how your exact order flows, inventory structures, and multi-hub warehouses would operate inside an integrated ERP or custom software system.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors shrink-0"
            >
              Request Live Demo
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
