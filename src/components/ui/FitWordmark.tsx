"use client";

import React, { useEffect, useRef } from "react";

interface FitWordmarkProps {
  text: string;
  className?: string;
}

/**
 * Renders a single line of text scaled so it exactly fills the width of its container,
 * at any screen size. Falls back to a viewport-based size before JavaScript runs.
 */
export default function FitWordmark({ text, className = "" }: FitWordmarkProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const el = textRef.current;
    if (!wrap || !el) return;

    const fit = () => {
      const available = wrap.clientWidth;
      if (!available) return;
      el.style.fontSize = "100px";
      const natural = el.getBoundingClientRect().width;
      if (natural > 0) el.style.fontSize = `${(100 * available) / natural}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [text]);

  return (
    <div ref={wrapRef} className="w-full overflow-hidden" aria-label={text} role="img">
      <span
        ref={textRef}
        aria-hidden="true"
        className={`inline-block whitespace-nowrap align-top ${className}`}
        style={{ fontSize: "13.5vw" }}
      >
        {text}
      </span>
    </div>
  );
}
