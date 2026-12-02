"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight, Building2, ShieldCheck } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function ContactModal({ isOpen, onClose, defaultService }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: defaultService || "ERP & Business Systems",
    timeline: "Within 1-3 months",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          source: "Consultation Modal",
          name: formData.name,
          email: formData.email,
          company: formData.company,
          service: formData.service,
          timeline: formData.timeline,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit inquiry. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error submitting inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setFormData({
      name: "",
      email: "",
      company: "",
      service: defaultService || "ERP & Business Systems",
      timeline: "Within 1-3 months",
      message: "",
    });
    onClose();
  };

  const servicesList = [
    "ERP & Business Systems",
    "Custom Software & Internal Tools",
    "Corporate Website Development",
    "Workflow Automation & Practical AI",
    "E-commerce & B2B Ordering Systems",
    "Cloud Infrastructure & IT Consulting",
    "Meta Ads (Facebook & Instagram)",
    "Affiliate Marketing",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#101114]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl border border-border overflow-hidden z-10 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-[#F7F8FA]">
          <span className="text-xs font-mono font-medium text-muted uppercase tracking-wider">
            Vipani Advisory · Direct Inquiry
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-muted hover:text-foreground hover:bg-white transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 bg-[#F7F8FA] text-foreground rounded-full flex items-center justify-center mx-auto mb-4 border border-border">
                <CheckCircle2 className="w-6 h-6 text-brand-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground tracking-tight mb-2 font-display">
                Inquiry Received
              </h3>
              <p className="text-muted max-w-md mx-auto mb-6 text-sm leading-relaxed">
                Thank you for contacting Vipani. Our engineering team will review your requirements and respond within one business day with an initial assessment.
              </p>
              <div className="bg-[#F7F8FA] p-4 rounded-xl max-w-md mx-auto text-left border border-border mb-6 text-xs">
                <div className="text-muted uppercase font-mono mb-1">Focus Area</div>
                <div className="font-semibold text-foreground">{formData.service}</div>
                <div className="text-muted mt-2">Email: {formData.email}</div>
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-foreground text-white font-mono text-xs font-medium hover:bg-brand-500 transition-colors"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h3 id="contact-modal-title" className="text-2xl font-bold tracking-tight text-foreground font-display">
                  Let's discuss your project.
                </h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  Tell us about your operational bottlenecks or technology requirements. We provide straightforward engineering counsel without sales pressure.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-[#F7F8FA] text-foreground text-sm focus:outline-none focus:border-foreground focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="work@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-[#F7F8FA] text-foreground text-sm focus:outline-none focus:border-foreground focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-1.5">
                      Company
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Company name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-border bg-[#F7F8FA] text-foreground text-sm focus:outline-none focus:border-foreground focus:bg-white transition-colors"
                      />
                      <Building2 className="w-4 h-4 text-muted absolute left-3 top-3" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-1.5">
                      Service Area
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-[#F7F8FA] text-foreground text-sm focus:outline-none focus:border-foreground focus:bg-white transition-colors"
                    >
                      {servicesList.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-foreground uppercase tracking-wider mb-1.5">
                    Project Overview
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe what you're looking to build, replace, or streamline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-[#F7F8FA] text-foreground text-sm focus:outline-none focus:border-foreground focus:bg-white transition-colors resize-none"
                  ></textarea>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-3 border-t border-border gap-4">
                  <div className="flex items-center text-xs text-muted space-x-1.5 font-mono">
                    <ShieldCheck className="w-4 h-4 text-muted" />
                    <span>Strict confidentiality assured</span>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-foreground hover:bg-brand-500 text-white font-mono text-xs font-medium transition-colors disabled:opacity-70"
                  >
                    {loading ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
