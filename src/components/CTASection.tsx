"use client";

import React from "react";
import { ChevronRight, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

interface CTASectionProps {
  onOpenContact: (service?: string) => void;
}

export default function CTASection({ onOpenContact }: CTASectionProps) {
  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28 text-center">
      {/* Subtle Radial Perspective Rays Mirroring Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <svg
          className="w-full h-full opacity-[0.38]"
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#D9DBE3" strokeWidth="1">
            <line x1="720" y1="540" x2="-60" y2="-20" />
            <line x1="720" y1="540" x2="240" y2="-20" />
            <line x1="720" y1="540" x2="500" y2="-20" />
            <line x1="720" y1="540" x2="720" y2="-20" />
            <line x1="720" y1="540" x2="940" y2="-20" />
            <line x1="720" y1="540" x2="1200" y2="-20" />
            <line x1="720" y1="540" x2="1500" y2="-20" />
          </g>
          <circle cx="720" cy="540" r="280" stroke="#E5E6EB" strokeWidth="1" />
          <circle cx="720" cy="540" r="440" stroke="#ECEEF3" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted mb-5">
            Start a Conversation
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-[-0.035em] text-foreground font-display leading-[1.06] mb-6">
            Let&apos;s build systems that{" "}
            <span className="text-gradient-accent">move your business.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#525560] max-w-2xl mx-auto leading-relaxed mb-10">
            Whether you are implementing an ERP foundation, automating manual workflows, or launching custom software, we welcome a straightforward technical discussion.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => onOpenContact()}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#101114] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors shadow-sm"
            >
              <span>Start a conversation</span>
            </button>

            <a
              href="mailto:advisory@vipani.visprisca.com"
              className="inline-flex items-center text-sm font-medium text-foreground hover:text-[#2563EB] transition-colors group"
            >
              <Mail className="w-4 h-4 mr-2 text-muted group-hover:text-[#2563EB]" />
              <span>advisory@vipani.visprisca.com</span>
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
