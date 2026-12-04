"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Calendar, ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const pastIssues = [
  {
    issue: "Dispatch #14",
    date: "November 2026",
    title: "The True Cost of Fragmented SaaS: Why Companies Are Unifying Under One Ledger",
    summary:
      "When a business runs on 14 disconnected SaaS subscriptions, reconciliation becomes a full-time job. We look at the math behind ERP consolidation and how single-ledger architecture eliminates manual synchronization.",
    readTime: "7 min read",
    tag: "ERP Architecture",
  },
  {
    issue: "Dispatch #13",
    date: "October 2026",
    title: "Designing Software Interfaces That Field Teams Actually Use",
    summary:
      "Enterprise software fails when it ignores the physical reality of the operator. Why warehouse workers reject 50-field forms, and how building dedicated task-focused interfaces reduces order turnaround by 60%.",
    readTime: "6 min read",
    tag: "UI/UX & Operations",
  },
  {
    issue: "Dispatch #12",
    date: "September 2026",
    title: "Event-Driven Automation: Connecting Webhooks Without Creating Technical Debt",
    summary:
      "A pragmatic look at building business automations that don't silently fail. Error-queues, idempotency keys, and why reliable automation requires logging states before triggering third-party APIs.",
    readTime: "9 min read",
    tag: "Automation Engineering",
  },
  {
    issue: "Dispatch #11",
    date: "August 2026",
    title: "The Build vs. Buy Matrix in 2026: When Bespoke Software Adds Balance Sheet Value",
    summary:
      "Off-the-shelf software covers 80% of standard accounting and payroll. But when your core competitive advantage lies in custom pricing matrices or customer portals, owning your codebase transforms cost into an enterprise asset.",
    readTime: "8 min read",
    tag: "Strategy & Tech Leadership",
  },
  {
    issue: "Dispatch #10",
    date: "July 2026",
    title: "Postgres for High-Volume Business Ledgers: Indexing, Partitioning, and Locking",
    summary:
      "An engineering breakdown of keeping financial ledgers and stock logs fast as database records scale past 5 million rows. Vacuum strategies, append-only journals, and query optimization.",
    readTime: "11 min read",
    tag: "Database Engineering",
  },
  {
    issue: "Dispatch #09",
    date: "June 2026",
    title: "Why B2B Commerce Requires Completely Different Architecture Than D2C",
    summary:
      "Credit limits, tiered customer price lists, contract agreements, and multi-warehouse routing: why consumer Shopify templates fail for wholesale distribution, and how to architect proper B2B buying flows.",
    readTime: "7 min read",
    tag: "E-commerce Systems",
  },
];

export default function NewslettersPage() {
  const [email, setEmail] = useState("");
  const [focus, setFocus] = useState("Operations & Supply Chain");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "newsletter",
          email,
          focus,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to subscribe right now. Please try again.");
      } else {
        setSubscribed(true);
      }
    } catch {
      setErrorMsg("Network error while subscribing. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Link
            href="/resources"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-muted hover:text-accent mb-6 group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Resources
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                Monthly Technical Journal
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-display mt-3 mb-6">
                Vipani Dispatches
              </h1>
              <p className="text-base sm:text-lg text-secondary leading-relaxed mb-6">
                A monthly brief for engineering directors, operations leads, and business owners. We write about real business systems, database architecture, ERP implementation lessons, and high-performance engineering.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-muted">
                <span className="flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent mr-1.5" /> Zero marketing spam
                </span>
                <span className="flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent mr-1.5" /> 100% technical and operational essays
                </span>
                <span className="flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent mr-1.5" /> Published once per month
                </span>
              </div>
            </div>

            {/* Newsletter Subscription Box */}
            <div className="lg:col-span-5 border border-border rounded-xl p-6 sm:p-8 bg-[#F7F8FA]">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#101114] text-white flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground font-display">
                    Join the Dispatches
                  </h3>
                  <p className="text-xs text-muted font-mono">Delivered to your inbox monthly</p>
                </div>
              </div>

              {subscribed ? (
                <div className="py-6 text-center space-y-3 bg-white rounded-lg border border-border p-5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" />
                  <div className="text-sm font-bold text-foreground font-display">
                    Subscription Confirmed
                  </div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Added <span className="font-semibold text-foreground">{email}</span> to Vipani Dispatches ({focus}).
                  </p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubscribe}>
                  <div>
                    <label htmlFor="newsletter-email" className="block text-xs font-mono uppercase text-muted mb-1.5">
                      Business Email
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="newsletter-role" className="block text-xs font-mono uppercase text-muted mb-1.5">
                      Your Focus
                    </label>
                    <select
                      id="newsletter-role"
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                    >
                      <option>Operations & Supply Chain</option>
                      <option>Engineering & Software Architecture</option>
                      <option>Founder / Executive Leadership</option>
                      <option>Finance & Accounting</option>
                    </select>
                  </div>
                  {errorMsg && (
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                      {errorMsg}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#101114] text-white text-xs font-mono uppercase tracking-wider hover:bg-accent transition-colors font-semibold disabled:opacity-60"
                  >
                    {submitting ? "Subscribing..." : "Subscribe to Monthly Dispatch"}
                  </button>
                  <p className="text-[11px] text-muted text-center">
                    No automated promotional sequences. One-click unsubscribe at any time.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Dispatch Archive */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border pt-12">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-display mb-8">
              Past Dispatches Archive
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastIssues.map((issue) => (
                <div
                  key={issue.issue}
                  className="border border-border rounded-xl p-6 bg-card flex flex-col justify-between hover:border-accent/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-muted mb-3">
                      <span className="text-accent font-semibold">{issue.issue}</span>
                      <span>{issue.date}</span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground font-display mb-3 leading-snug">
                      {issue.title}
                    </h3>

                    <p className="text-xs text-secondary leading-relaxed mb-6">
                      {issue.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-mono">
                    <span className="bg-[#F7F8FA] px-2.5 py-1 rounded text-muted border border-border">
                      {issue.tag}
                    </span>
                    <span className="text-muted">{issue.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
