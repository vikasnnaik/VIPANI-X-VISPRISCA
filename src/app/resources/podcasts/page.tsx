import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Radio, Play, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Technology Podcasts & Audio Discussions | Vipani Resources",
  description:
    "Audio discussions on business software, ERP implementations and practical engineering trade-offs from the Vipani team.",
  path: "/resources/podcasts",
});

export default function PodcastsPage() {
  const episodes = [
    {
      episodeNumber: 1,
      title: "Episode 01: Why Mid-Market Companies Struggle with ERP Projects",
      duration: "34 min",
      recordedDate: "November 2026",
      description:
        "A frank discussion exploring the operational and human dynamics behind ERP deployments: how to manage internal change, avoid over-customizing off-the-shelf modules, and keep accounting teams aligned.",
      topics: ["Change management in family-owned and mid-market firms", "Why out-of-the-box workflows often fail without clean data mapping", "The real costs of ongoing ERP maintenance"],
    },
    {
      episodeNumber: 2,
      title: "Episode 02: Building vs. Buying Software in 2026",
      duration: "29 min",
      recordedDate: "October 2026",
      description:
        "Examining when it makes commercial sense to pay for monthly SaaS subscriptions versus when building custom, owned software provides a distinct competitive advantage.",
      topics: ["Calculating 5-year Total Cost of Ownership (TCO)", "When proprietary workflows justify custom engineering", "Maintaining custom software without dedicated in-house developers"],
    },
    {
      episodeNumber: 3,
      title: "Episode 03: The Architecture of Reliable Process Automation",
      duration: "31 min",
      recordedDate: "September 2026",
      description:
        "Exploring how to design event-driven webhooks and document extraction pipelines that don't break when third-party APIs change.",
      topics: ["Designing error-handling queues and retry logic", "Human-in-the-loop review interfaces for document parsing", "Security and least-privilege API token governance"],
    },
  ];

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
              <span className="text-brand-600 font-semibold">Podcasts</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              The Vipani technology podcast.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Candid audio conversations exploring business technology, enterprise software craft, and pragmatic operational strategy with engineering leads.
            </p>
          </div>

          {/* Episodes List with Audio Interface */}
          <div className="space-y-8 max-w-4xl">
            {episodes.map((ep) => (
              <div key={ep.episodeNumber} className="p-8 bg-white rounded-2xl border border-border space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-border gap-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#101114] text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      EP {ep.episodeNumber}
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground font-display">{ep.title}</h2>
                      <div className="text-xs font-mono text-muted">{ep.recordedDate} · Duration: {ep.duration}</div>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {ep.description}
                </p>

                {/* Episode availability — audio is not published yet */}
                <div className="p-4 bg-[#F7F8FA] rounded-xl border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center shrink-0">
                      <Play className="w-4 h-4 ml-0.5 text-muted" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-foreground">Audio coming soon</div>
                      <div className="text-[11px] text-muted">Subscribe to get this episode as soon as it&apos;s released.</div>
                    </div>
                  </div>
                  <Link
                    href="/resources/newsletters"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-foreground text-white text-xs font-medium hover:bg-brand-600 transition-colors shrink-0"
                  >
                    Notify me
                  </Link>
                </div>

                <div className="space-y-1 pt-2">
                  <div className="text-[10px] font-mono uppercase text-muted tracking-wider">Topics Discussed:</div>
                  <div className="flex flex-wrap gap-2">
                    {ep.topics.map((topic) => (
                      <span key={topic} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F7F8FA] border border-border text-muted">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
