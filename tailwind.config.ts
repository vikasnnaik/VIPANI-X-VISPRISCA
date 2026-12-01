import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F7F5",
        foreground: "#101114",
        surface: "#FFFFFF",
        "surface-muted": "#EFEFF4",
        muted: "#666872",
        "muted-dark": "#8C90A0",
        border: "#E5E6EB",
        "border-subtle": "#EFEFF2",
        "border-dark": "#1E293B",
        "dark-bg": "#0A0B0D",
        "dark-surface": "#121B2E",
        "dark-card": "#182338",
        brand: {
          50: "#EEF3FF",
          100: "#DCE5FD",
          200: "#BDCFFB",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
        },
        vipani: {
          navy: "#0F172A",
          blue: "#2563EB",
          lavender: "#8B5CF6",
          teal: "#10B981",
          amber: "#D97706",
          coral: "#E11D48",
          charcoal: "#101114",
          offwhite: "#F7F7F5",
        },
        service: {
          erp: "#4169F5",
          web: "#8B5CF6",
          software: "#6366F1",
          ecommerce: "#F18D83",
          automation: "#39B8A7",
          cloud: "#1E3A8A",
          uiux: "#A99BFA",
          support: "#F2B45F",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(16, 17, 20, 0.03), 0 1px 2px -1px rgba(16, 17, 20, 0.03)",
        card: "0 4px 20px -2px rgba(16, 17, 20, 0.05)",
        "card-hover": "0 12px 36px -4px rgba(16, 17, 20, 0.09)",
        glow: "0 0 40px -10px rgba(49, 92, 235, 0.25)",
        "dark-card": "0 8px 30px rgba(0, 0, 0, 0.4)",
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
        tight: "-0.015em",
      },
      animation: {
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 9s ease-in-out infinite",
        "flow-line": "flowLine 3s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1deg)" },
        },
        flowLine: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
