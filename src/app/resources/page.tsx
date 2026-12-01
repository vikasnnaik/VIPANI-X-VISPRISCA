"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { blogPosts, faqList, glossaryTerms, ebookGuides, tutorialsList } from "@/data/resources";
import { dashboardVideos } from "@/data/videos";
import { ArrowRight, Search, BookOpen, Video, Code, HelpCircle, FileText, Compass, GraduationCap, Radio, Layers } from "lucide-react";

export default function ResourcesHubPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");

  const resourceCategories = [
    { id: "docs", name: "Documentation", href: "/resources/documentation", icon: BookOpen, count: "Admin & User Guides" },
    { id: "dev", name: "Developer Docs & APIs", href: "/resources/developers", icon: Code, count: "Architecture & Webhooks" },
    { id: "videos", name: "Video Walkthroughs", href: "/resources/videos", icon: Video, count: `${dashboardVideos.length} Demos` },
    { id: "tutorials", name: "Step-by-Step Tutorials", href: "/resources/tutorials", icon: Compass, count: `${tutorialsList.length} Technical Guides` },
    { id: "blog", name: "Articles & Insights", href: "/resources/blog", icon: FileText, count: `${blogPosts.length} Articles` },
    { id: "faqs", name: "Frequently Asked Questions", href: "/resources/faqs", icon: HelpCircle, count: `${faqList.length} Answers` },
    { id: "ebooks", name: "Planning E-books", href: "/resources/ebooks", icon: BookOpen, count: `${ebookGuides.length} Guides` },
    { id: "tools", name: "Interactive Free Tools", href: "/tools", icon: Layers, count: "Cost & ROI Calculators" },
    { id: "use-cases", name: "Operational Use Cases", href: "/resources/use-cases", icon: Compass, count: "Problem to Outcome" },
    { id: "training", name: "Training & Onboarding", href: "/resources/training", icon: GraduationCap, count: "ERP & Tech Workshops" },
    { id: "short-videos", name: "1-Minute Video Explainers", href: "/resources/short-videos", icon: Video, count: "Short Explainers" },
    { id: "sdr-course", name: "SDR Training Curriculum", href: "/resources/sdr-course", icon: GraduationCap, count: "Sales Dev Course" },
    { id: "webinars", name: "Webinars & Workshops", href: "/resources/webinars", icon: Video, count: "Technical Strategy" },
    { id: "podcasts", name: "Technology Podcasts", href: "/resources/podcasts", icon: Radio, count: "Audio Discussions" },
    { id: "glossary", name: "Business Tech Glossary", href: "/resources/glossary", icon: BookOpen, count: `${glossaryTerms.length} Definitions` },
    { id: "crm-guide", name: "CRM for Everyone", href: "/resources/crm-guide", icon: FileText, count: "Vendor-Neutral Guide" },
    { id: "compare-crm", name: "Compare CRM Options", href: "/resources/compare-crm", icon: Layers, count: "Architecture Matrix" },
    { id: "newsletters", name: "Newsletter Archive", href: "/resources/newsletters", icon: FileText, count: "Past Dispatches" },
    { id: "release-notes", name: "Release Notes", href: "/resources/release-notes", icon: Code, count: "Platform Updates" },
  ];

  // Combined search results
  const allSearchable = [
    ...blogPosts.map((b) => ({ title: b.title, type: "Article", summary: b.summary, href: b.href })),
    ...tutorialsList.map((t) => ({ title: t.title, type: "Tutorial", summary: t.summary, href: t.href })),
    ...faqList.map((f) => ({ title: f.question, type: "FAQ", summary: f.answer, href: "/resources/faqs" })),
    ...glossaryTerms.map((g) => ({ title: g.term, type: "Glossary", summary: g.definition, href: "/resources/glossary" })),
    ...dashboardVideos.map((v) => ({ title: v.title, type: "Video Demo", summary: v.description, href: "/resources/videos" })),
  ];

  const searchResults = searchQuery.trim() === ""
    ? []
    : allSearchable.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.summary.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-5 pb-10 border-b border-border">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Knowledge Ecosystem
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06]">
              Documentation, guides,{" "}
              <span className="text-gradient-accent">and operational resources.</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              Explore our comprehensive library of technical documentation, software walkthrough videos, architectural guides, step-by-step tutorials, and interactive business tools.
            </p>
          </div>

          {/* Search Across All Resources */}
          <div className="relative max-w-2xl">
            <input
              type="text"
              placeholder="Search across all guides, tutorials, videos, FAQs, and glossary terms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border bg-white text-xs sm:text-sm font-mono focus:outline-none focus:border-foreground shadow-xs"
            />
            <Search className="w-5 h-5 text-muted absolute left-3.5 top-3.5" />
          </div>

          {/* Real-Time Search Results (if searching) */}
          {searchQuery.trim() !== "" && (
            <div className="p-6 bg-white rounded-2xl border border-border space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-muted pb-3 border-b border-border">
                <span>Search Results for "{searchQuery}"</span>
                <span>{searchResults.length} matches found</span>
              </div>

              {searchResults.length > 0 ? (
                <div className="divide-y divide-border">
                  {searchResults.map((item, i) => (
                    <Link
                      key={i}
                      href={item.href}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F7F8FA] p-2 rounded-lg transition-colors group"
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase text-brand-600 block mb-0.5">
                          {item.type}
                        </span>
                        <h4 className="text-sm font-bold text-foreground group-hover:text-brand-600 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs text-muted line-clamp-1">{item.summary}</p>
                      </div>
                      <span className="text-xs font-mono text-muted group-hover:text-foreground shrink-0 flex items-center">
                        <span>Read / View</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-xs font-mono text-muted">
                  No resources found matching "{searchQuery}". Try browsing by category below.
                </div>
              )}
            </div>
          )}

          {/* Resource Categories Master Directory */}
          <div className="space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-muted">
              Resource Directory
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {resourceCategories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    className="p-6 bg-white rounded-xl border border-border hover:border-brand-500 hover:shadow-subtle transition-all duration-150 flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      <div className="w-9 h-9 rounded-lg bg-[#F7F8FA] border border-border flex items-center justify-center text-foreground group-hover:text-brand-600 group-hover:border-brand-500 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground group-hover:text-brand-600 transition-colors font-display">
                          {cat.name}
                        </h3>
                        <p className="text-xs text-muted font-mono mt-0.5">{cat.count}</p>
                      </div>
                    </div>

                    <div className="pt-4 text-xs font-mono text-muted flex items-center justify-between border-t border-border/80 mt-4">
                      <span>Explore section</span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-brand-600 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Featured Articles & Insights */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-muted mb-1">
                  Articles & Essays
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground font-display">
                  Recent Engineering & Strategy Insights
                </h2>
              </div>
              <Link href="/resources/blog" className="text-xs font-mono font-medium text-foreground hover:text-brand-500 flex items-center">
                <span>All Articles</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={post.href}
                  className="p-6 bg-white rounded-xl border border-border hover:border-brand-500 transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                      <span>{post.category}</span>
                      <span>{post.readTimeOrDuration}</span>
                    </div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-brand-600 transition-colors font-display">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                  <div className="pt-4 text-xs font-mono text-muted flex items-center justify-between border-t border-border/80 mt-4">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-brand-600" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Video Walkthrough Highlights */}
          <div className="space-y-6 pt-10 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-muted mb-1">
                  Software Walkthroughs
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground font-display">
                  Recorded System Demonstrations
                </h2>
              </div>
              <Link href="/resources/videos" className="text-xs font-mono font-medium text-foreground hover:text-brand-500 flex items-center">
                <span>All Videos</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dashboardVideos.slice(0, 2).map((vid) => (
                <div key={vid.id} className="p-6 bg-white rounded-xl border border-border space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-brand-600 font-semibold">{vid.serviceCategory}</span>
                    <span className="text-muted">Duration: {vid.duration}</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground font-display">{vid.title}</h3>
                  <p className="text-xs text-muted line-clamp-2">{vid.description}</p>
                  <div className="pt-2">
                    <Link
                      href="/resources/videos"
                      className="inline-flex items-center text-xs font-mono text-foreground hover:text-brand-500 font-medium"
                    >
                      <span>Watch Demonstration</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversion CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Have a technical question about your stack?
              </h3>
              <p className="text-sm text-[#8C90A0]">
                Our technology team is available to discuss your architecture, software requirements, or ERP modernization.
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
