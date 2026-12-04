"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Clock, ShieldCheck, CheckCircle2, ArrowRight, MessageSquare, Building2, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    service: "ERP Solutions",
    budget: "$15,000 – $35,000",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          source: "Contact Page",
          name: formData.fullName,
          email: formData.email,
          company: formData.company,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to send inquiry. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error submitting inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Link
            href="/"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-muted hover:text-accent mb-6 group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Direct Engineering Consultation
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mt-4 mb-6">
              Start a conversation{" "}
              <span className="text-gradient-accent">with Vipani.</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#525560] leading-relaxed">
              We discuss technical feasibility, operational bottlenecks, and realistic timelines upfront. You will speak directly with an engineering lead, not an aggressive sales representative.
            </p>
          </div>
        </section>

        {/* Contact Form & Information Split */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Interactive Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="border border-border rounded-xl p-6 sm:p-10 bg-card shadow-sm">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto border border-green-200">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground font-display">
                      Consultation Request Received
                    </h3>
                    <p className="text-sm text-secondary max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Vipani. A senior technical architect is reviewing your inquiry and will respond to <span className="font-semibold text-foreground">{formData.email}</span> within 1 business day.
                    </p>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            fullName: "",
                            email: "",
                            company: "",
                            service: "ERP Solutions",
                            budget: "$15,000 – $35,000",
                            message: "",
                          });
                        }}
                        className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-accent font-semibold hover:underline"
                      >
                        Submit another inquiry &rarr;
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                          Your Name <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Priya Sharma"
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                          Work Email <span className="text-accent">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="priya@company.com"
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Acme Industrial Ltd."
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                          Primary Area of Need
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                        >
                          <option>ERP Implementation & Consulting</option>
                          <option>Custom Software Development</option>
                          <option>Website & Digital Experience</option>
                          <option>B2B E-commerce Platform</option>
                          <option>Business Process Automation</option>
                          <option>Cloud Infrastructure & DevOps</option>
                          <option>UI/UX Product Design</option>
                          <option>IT Strategy & Advisory</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                        Anticipated Project Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent"
                      >
                        <option>&lt; $5,000 (Scoping & Advisory)</option>
                        <option>$5,000 – $15,000 (Targeted Module / Web Platform)</option>
                        <option>$15,000 – $35,000 (Mid-Market ERP / Custom Software)</option>
                        <option>$35,000 – $75,000 (Full Multi-Facility Transformation)</option>
                        <option>&gt; $75,000 (Enterprise Deployment)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                        Operational Challenge / Project Goals <span className="text-accent">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your current systems, data bottlenecks, or what you are aiming to build..."
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:border-accent leading-relaxed"
                      />
                    </div>

                    {errorMsg && (
                      <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-lg bg-[#101114] text-white text-xs font-mono uppercase tracking-wider hover:bg-accent transition-colors font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Technical Inquiry"}</span>
                      <Send className="w-4 h-4 ml-1" />
                    </button>

                    <p className="text-[11px] text-muted text-center font-mono">
                      Strict privacy commitment. We never sell contact information or share project scopes.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Channels & Guarantees (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-border rounded-xl p-6 sm:p-8 bg-[#F7F8FA]">
                <h3 className="text-lg font-bold text-foreground font-display mb-4">
                  What Happens Next?
                </h3>
                <div className="space-y-4 text-xs text-secondary leading-relaxed">
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 text-accent font-mono flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <strong className="text-foreground">Technical Review:</strong> We examine your current tools, team size, and architectural feasibility before proposing a conversation.
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 text-accent font-mono flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <strong className="text-foreground">30-Minute Discovery:</strong> A focused screen-share exploring data structures, integrations, and milestones.
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 text-accent font-mono flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <strong className="text-foreground">Clear Specification:</strong> A fixed-scope proposal with phased timelines and transparent deliverables.
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-border rounded-xl p-6 sm:p-8 bg-card space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                  Direct Communication
                </h4>

                <div className="flex items-center space-x-3 text-xs">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span className="font-mono text-foreground">contact@visprisca.com</span>
                </div>

                <div className="flex items-center space-x-3 text-xs">
                  <Clock className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-secondary">Mon – Fri, 9:00 AM – 6:00 PM IST (UTC+5:30)</span>
                </div>

                <div className="flex items-center space-x-3 text-xs">
                  <Building2 className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-secondary">VisPrisca Technology Services Division</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
