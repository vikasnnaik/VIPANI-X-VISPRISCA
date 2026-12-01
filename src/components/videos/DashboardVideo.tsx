"use client";

import React, { useRef, useEffect } from "react";
import { CheckCircle2, ShieldCheck, Database, RefreshCw } from "lucide-react";
import { DashboardVideoItem } from "@/data/videos";
import AmbientVideo from "./AmbientVideo";

interface DashboardVideoProps {
  video: DashboardVideoItem;
  className?: string;
}

export default function DashboardVideo({ video, className = "" }: DashboardVideoProps) {
  const videoCategoryToType = (cat: string): "erp" | "web" | "software" | "ecommerce" | "automation" => {
    switch (cat) {
      case "erp":
        return "erp";
      case "web":
        return "web";
      case "ecommerce":
        return "ecommerce";
      case "automation":
        return "automation";
      case "software":
      default:
        return "software";
    }
  };

  return (
    <div className={`bg-white rounded-2xl border border-border overflow-hidden shadow-sm ${className}`}>
      {/* Video Context Header */}
      <div className="p-6 md:p-8 border-b border-border bg-[#F7F8FA]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold bg-accent/5 px-2.5 py-1 rounded-md border border-accent/20">
            {video.serviceCategory} · System Walkthrough
          </span>
          <span className="text-xs font-mono text-muted flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5" />
            Viewport Autoplay Muted
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-display mb-2">
          {video.title}
        </h3>

        <p className="text-xs sm:text-sm text-secondary leading-relaxed max-w-3xl">
          {video.description}
        </p>
      </div>

      {/* Autoplay Ambient Dashboard Video Frame (NO PLAY BUTTONS · CONTINUOUS VIEWPORT PLAYBACK) */}
      <div className="p-4 sm:p-6 bg-white">
        <AmbientVideo
          src={video.videoUrl}
          title={video.title}
          type={videoCategoryToType(video.category)}
          aspectRatio="aspect-[16/10]"
          badge={video.thumbnailLabel}
        />
      </div>

      {/* Demonstrated Capabilities List (Clear Technical Inclusions) */}
      <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 bg-white">
        <div className="text-xs font-mono uppercase tracking-wider text-muted mb-3 font-semibold">
          Demonstrated System Capabilities:
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {video.whatYouWillSee.map((point) => (
            <div key={point} className="flex items-start text-xs text-secondary space-x-2">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
