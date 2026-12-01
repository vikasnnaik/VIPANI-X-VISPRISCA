"use client";

import React, { useRef, useEffect, useState } from "react";
import { Database } from "lucide-react";

export interface AmbientVideoProps {
  src?: string;
  poster?: string;
  title?: string;
  aspectRatio?: string;
  className?: string;
  type?: "erp" | "web" | "software" | "ecommerce" | "automation";
  caption?: string;
  badge?: string;
}

export default function AmbientVideo({
  src,
  poster,
  title = "Operational System Interface",
  aspectRatio = "aspect-[16/10]",
  className = "",
  type = "erp",
  caption,
  badge = "Interface Model",
}: AmbientVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Intersection Observer for autoplay when visible & pause when outside viewport
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!container || !src) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches && video) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (video) {
            video.play().catch(() => {
              // Gracefully handle browser autoplay policy restriction
            });
          }
        } else {
          if (video) {
            video.pause();
          }
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={`relative rounded-xl border border-border bg-[#F7F8FA] overflow-hidden shadow-sm flex flex-col ${className}`}
    >
      {/* Software Window Chrome (Title Bar) */}
      <div className="px-4 py-2.5 bg-white border-b border-border flex items-center justify-between select-none">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
          </div>
          <span className="text-[11px] font-mono text-muted pl-2 truncate max-w-[200px] sm:max-w-xs">
            {type === "erp" && "erp.internal.network/general-journal"}
            {type === "web" && "cms.vipani.visprisca.com/editor"}
            {type === "software" && "ops.console.internal/dispatch"}
            {type === "ecommerce" && "wholesale.portal/catalog-matrix"}
            {type === "automation" && "pipelines.worker.internal/workflows"}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-[#F7F8FA] text-muted border border-border">
            {badge}
          </span>
        </div>
      </div>

      {/* Main Video / Interface Viewport Container */}
      <div className={`relative w-full ${aspectRatio} bg-[#FFFFFF] overflow-hidden`}>
        {src ? (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
            onLoadedData={() => setIsVideoLoaded(true)}
            className="w-full h-full object-cover pointer-events-none"
            aria-label={title}
          />
        ) : (
          /* High-Fidelity Interface Schematic (Clearly identified as demo illustration) */
          <div className="w-full h-full p-4 sm:p-6 flex flex-col justify-between font-sans select-none bg-white text-foreground">
            {/* Context Navigation Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono">
              <div className="flex items-center space-x-3">
                <span className="font-semibold text-foreground flex items-center">
                  <Database className="w-3.5 h-3.5 mr-1.5 text-vipani-blue" />
                  {type === "erp" && "General Ledger Journal (Sample View)"}
                  {type === "web" && "Content Modeling Console (Sample View)"}
                  {type === "software" && "Operations Dispatch Console (Sample View)"}
                  {type === "ecommerce" && "B2B Wholesale SKU Matrix (Sample View)"}
                  {type === "automation" && "Document Extraction Pipeline (Sample View)"}
                </span>
              </div>
              <span className="text-[10px] text-muted font-mono uppercase bg-[#F7F8FA] px-2 py-0.5 rounded border border-border">
                Demo Illustration
              </span>
            </div>

            {/* Screen 1: Sample ERP Ledger Table */}
            {type === "erp" && (
              <div className="my-auto py-2 overflow-x-auto text-xs">
                <table className="w-full border-collapse font-mono text-[11px]">
                  <thead>
                    <tr className="border-b border-border text-muted uppercase text-[10px]">
                      <th className="py-2 text-left font-medium">Account Title</th>
                      <th className="py-2 text-left font-medium">Category</th>
                      <th className="py-2 text-right font-medium">Debit ($)</th>
                      <th className="py-2 text-right font-medium">Credit ($)</th>
                      <th className="py-2 text-right font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr>
                      <td className="py-2.5 text-foreground font-medium">Inventory · Central Hub</td>
                      <td className="py-2.5 text-muted">Current Assets</td>
                      <td className="py-2.5 text-right font-medium text-foreground">12,400.00</td>
                      <td className="py-2.5 text-right text-muted">—</td>
                      <td className="py-2.5 text-right text-muted">Reconciled</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-foreground font-medium">Accounts Payable · Sourcing</td>
                      <td className="py-2.5 text-muted">Current Liabilities</td>
                      <td className="py-2.5 text-right text-muted">—</td>
                      <td className="py-2.5 text-right font-medium text-foreground">12,400.00</td>
                      <td className="py-2.5 text-right text-muted">Reconciled</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-foreground font-medium">Trade Receivables · Wholesale</td>
                      <td className="py-2.5 text-muted">Current Assets</td>
                      <td className="py-2.5 text-right font-medium text-foreground">24,500.00</td>
                      <td className="py-2.5 text-right text-muted">—</td>
                      <td className="py-2.5 text-right text-muted">Posted</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Screen 2: B2B Wholesale / Commerce Catalog Screen */}
            {type === "ecommerce" && (
              <div className="my-auto py-2 space-y-2.5 font-mono text-xs">
                <div className="grid grid-cols-4 gap-3 pb-2 border-b border-border text-[10px] text-muted uppercase">
                  <span>Product / SKU</span>
                  <span>Warehouse Hub</span>
                  <span>Tier Contract</span>
                  <span className="text-right">Allocation</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[#F7F8FA] border border-border">
                  <div>
                    <span className="font-semibold text-foreground">SKU-IND-4022</span>
                    <p className="text-[11px] text-muted font-sans">Precision Component 40mm</p>
                  </div>
                  <span className="text-muted">Central Hub A</span>
                  <span className="font-medium text-foreground">Wholesale Tier</span>
                  <span className="text-foreground text-[11px] font-semibold">Reserved</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-white border border-border">
                  <div>
                    <span className="font-semibold text-foreground">SKU-IND-4023</span>
                    <p className="text-[11px] text-muted font-sans">Coupling Assembly</p>
                  </div>
                  <span className="text-muted">Hub B</span>
                  <span className="font-medium text-foreground">Standard Contract</span>
                  <span className="text-foreground text-[11px] font-semibold">Reserved</span>
                </div>
              </div>
            )}

            {/* Screen 3: Software / Web / Automation Schema */}
            {(type === "software" || type === "web" || type === "automation") && (
              <div className="my-auto py-2 space-y-3 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-[#F7F8FA] border border-border">
                    <span className="text-[10px] text-muted uppercase block">Architecture</span>
                    <span className="text-sm font-bold text-foreground">Next.js 14 App Router</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F7F8FA] border border-border">
                    <span className="text-[10px] text-muted uppercase block">Data Model</span>
                    <span className="text-sm font-bold text-foreground">PostgreSQL Relational</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F7F8FA] border border-border">
                    <span className="text-[10px] text-muted uppercase block">Governance</span>
                    <span className="text-sm font-bold text-foreground">Sovereign Code (Git)</span>
                  </div>
                </div>

                <div className="bg-[#101114] text-white p-3 rounded-lg text-[11px] font-mono space-y-1">
                  <div className="text-muted flex justify-between">
                    <span>Workflow Specification</span>
                    <span className="text-white">API Contract</span>
                  </div>
                  <div className="text-gray-300">
                    POST /api/v2/orders/sync :: validate schema :: commit to isolated database
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Note */}
            <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted">
              <span>System Design Schematic</span>
              <span className="text-secondary font-medium">
                Vipani Engineering Deliverable
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Caption or Context Details if specified */}
      {caption && (
        <div className="px-5 py-3 bg-white border-t border-border text-xs text-secondary leading-relaxed">
          {caption}
        </div>
      )}
    </div>
  );
}
