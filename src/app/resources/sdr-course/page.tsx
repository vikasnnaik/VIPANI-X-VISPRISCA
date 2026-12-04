import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GraduationCap, Check, ArrowRight, BookOpen, Clock } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "SDR Training Course | Vipani Resources",
  description:
    "A free training curriculum for Sales Development Representatives selling business software and B2B technology.",
  path: "/resources/sdr-course",
});

export default function SdrCoursePage() {
  const courseModules = [
    {
      moduleNumber: "Module 01",
      title: "Understanding B2B Software & Buyer Persona Realities",
      duration: "4 Lessons · 2.5 Hours",
      lessons: [
        "How COOs, CFOs, and Operations Leaders think about software investments",
        "Identifying pain points: spreadsheets vs. ERP vs. custom code",
        "Speaking the language of business operations rather than technical jargon",
        "Understanding B2B sales cycles, procurement committees, and risk aversion",
      ],
    },
    {
      moduleNumber: "Module 02",
      title: "Discovery Frameworks & Qualifying Operational Pain",
      duration: "5 Lessons · 3 Hours",
      lessons: [
        "Designing discovery questions that uncover genuine software bottlenecks",
        "Differentiating between minor nuisances and six-figure operational leaks",
        "Qualifying technical requirements without making false promises",
        "Mapping stakeholder hierarchies across accounting, warehouse, and executive leadership",
      ],
    },
    {
      moduleNumber: "Module 03",
      title: "Cold Outreach Craftsmanship & Trust-Anchored Messaging",
      duration: "4 Lessons · 2 Hours",
      lessons: [
        "Writing concise, respectful emails that focus on operational reality",
        "Avoiding aggressive sales tropes that turn away mid-market decision-makers",
        "Leveraging case study frameworks and industry-specific bottlenecks in outreach",
        "Following up with value: sharing architectural checklists and planning playbooks",
      ],
    },
    {
      moduleNumber: "Module 04",
      title: "Demo Coordination & Technical Handoff Protocols",
      duration: "3 Lessons · 1.5 Hours",
      lessons: [
        "Preparing prospective clients for engineering discovery walkthroughs",
        "Briefing technical leads on customer requirements and legacy software constraints",
        "Documenting discovery notes accurately in CRM pipelines",
        "Following up post-demo with customized proposal summaries",
      ],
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
              <span className="text-brand-600 font-semibold">Educational Course</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Sales Development Representative (SDR) curriculum.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              An educational training program for representatives learning to articulate business technology, qualify operational challenges, and engage mid-market enterprise buyers with credibility.
            </p>
          </div>

          {/* Course Overview Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
            <div className="p-6 bg-white rounded-xl border border-border space-y-1">
              <div className="text-xs font-mono text-muted uppercase">Curriculum Structure</div>
              <div className="text-2xl font-bold font-display text-foreground">4 Core Modules</div>
              <div className="text-xs text-muted font-mono">16 Structured Lessons</div>
            </div>
            <div className="p-6 bg-white rounded-xl border border-border space-y-1">
              <div className="text-xs font-mono text-muted uppercase">Total Course Time</div>
              <div className="text-2xl font-bold font-display text-foreground">9 Hours</div>
              <div className="text-xs text-muted font-mono">Self-Paced Learning</div>
            </div>
            <div className="p-6 bg-white rounded-xl border border-border space-y-1">
              <div className="text-xs font-mono text-muted uppercase">Learning Format</div>
              <div className="text-2xl font-bold font-display text-foreground">Video + Frameworks</div>
              <div className="text-xs text-muted font-mono">Downloadable templates</div>
            </div>
          </div>

          {/* Curriculum Modules */}
          <div className="space-y-8 max-w-4xl">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Course Syllabus
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Detailed Lesson Modules
              </h2>
            </div>

            <div className="space-y-6">
              {courseModules.map((mod) => (
                <div key={mod.moduleNumber} className="p-7 bg-white rounded-2xl border border-border space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-border gap-2">
                    <div>
                      <span className="text-xs font-mono text-brand-600 uppercase font-semibold">{mod.moduleNumber}</span>
                      <h3 className="text-lg font-bold text-foreground font-display">{mod.title}</h3>
                    </div>
                    <span className="text-xs font-mono text-muted bg-[#F7F8FA] px-3 py-1 rounded border border-border">
                      {mod.duration}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">Lessons Covered:</div>
                    {mod.lessons.map((lesson) => (
                      <div key={lesson} className="text-xs text-foreground/80 flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                        <span>{lesson}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enrollment CTA */}
          <div className="p-8 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-4xl">
            <div className="max-w-xl space-y-1">
              <h3 className="text-xl font-bold font-display">
                Interested in enrolling your sales development team?
              </h3>
              <p className="text-xs text-[#8C90A0]">
                We offer private cohort workshops and customized learning paths tailored to your commercial technology stack.
              </p>
            </div>
            <Link
              href="/contact?service=SDR+Course"
              className="px-6 py-3 rounded-lg bg-white text-[#101114] font-mono text-xs font-semibold hover:bg-brand-500 hover:text-white transition-colors shrink-0"
            >
              Inquire About Enrollment
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
