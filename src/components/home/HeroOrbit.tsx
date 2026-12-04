"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Boxes,
  Globe,
  Code2,
  Workflow,
  Cloud,
  ShoppingBag,
  Megaphone,
  Handshake,
} from "lucide-react";

// Eight services evenly spaced on a ring (% of the stage, centre = 50/50). Mostly blue, with a few accent hues.
const nodes = [
  { label: "ERP", icon: Boxes, x: 50.0, y: 13.0, color: "#2563EB" },
  { label: "Websites", icon: Globe, x: 76.2, y: 23.8, color: "#0EA5E9" },
  { label: "Custom software", icon: Code2, x: 87.0, y: 50.0, color: "#4F46E5" },
  { label: "Automation", icon: Workflow, x: 76.2, y: 76.2, color: "#7C3AED" },
  { label: "Cloud", icon: Cloud, x: 50.0, y: 87.0, color: "#2563EB" },
  { label: "Meta ads", icon: Megaphone, x: 23.8, y: 76.2, color: "#2563EB" },
  { label: "Affiliate", icon: Handshake, x: 13.0, y: 50.0, color: "#D97706" },
  { label: "E-commerce", icon: ShoppingBag, x: 23.8, y: 23.8, color: "#0EA5E9" },
];

export default function HeroOrbit() {
  const reduce = useReducedMotion();
  const outer = nodes;

  return (
    <div className="relative w-full max-w-[560px] aspect-square mx-auto select-none" aria-hidden="true">
      {/* rings */}
      <div className="absolute inset-[13%] rounded-full border border-dashed border-[#D9E2F7]" />
      <div className="absolute inset-[29%] rounded-full border border-[#E8EDF8]" />
      <div className="absolute inset-[38%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_70%)]" />

      {/* connecting lines with travelling pulses */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none">
        {outer.map((n, i) => (
          <g key={n.label}>
            <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="#DCE4F5" strokeWidth="0.35" />
            {!reduce && (
              <line
                x1="50"
                y1="50"
                x2={n.x}
                y2={n.y}
                stroke={n.color}
                strokeWidth="0.6"
                strokeLinecap="round"
                strokeDasharray="3 60"
                className="hero-pulse"
                style={{ animationDelay: `${i * 0.45}s` }}
              />
            )}
          </g>
        ))}
      </svg>

      {/* core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={reduce ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[112px] h-[112px] sm:w-[132px] sm:h-[132px] rounded-[32px] bg-[#1d1d1f] text-white flex flex-col items-center justify-center shadow-[0_30px_60px_-20px_rgba(29,29,31,0.45)]"
        >
          <img src="/logo.png" alt="" width={40} height={40} className="w-9 h-9 sm:w-10 sm:h-10 object-contain" />
          <span className="mt-2 text-[15px] font-bold tracking-tight">Vipani</span>
          <span className="text-[9px] tracking-[0.18em] text-white/55 font-medium">ONE TEAM</span>
          {!reduce && <span className="absolute inset-0 rounded-[32px] ring-2 ring-[#2563EB]/40 animate-[corePing_3s_ease-out_infinite]" />}
        </motion.div>
      </div>

      {/* service chips */}
      {outer.map((n, i) => {
        const Icon = n.icon;
        return (
          <motion.div
            key={n.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={`flex items-center gap-2 rounded-full bg-white/95 backdrop-blur border border-[#E5E7EF] p-1.5 sm:pr-3.5 shadow-[0_8px_24px_-12px_rgba(16,24,40,0.25)] ${reduce ? "" : "animate-float"}`}
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: `${n.color}14`, color: n.color }}>
                <Icon className="w-3.5 h-3.5" strokeWidth={2.2} />
              </span>
              <span className="hidden sm:inline text-[12.5px] font-semibold text-[#1d1d1f] whitespace-nowrap">{n.label}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
