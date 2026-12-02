import React from "react";

interface Props {
  slug: string;
}

export default function ServiceVisualShowcase({ slug }: Props) {
  switch (slug) {
    case "erp-solutions":
      return (
        <div className="rounded-[28px] bg-[#0B1221] text-white p-8 sm:p-11 border border-[#1C2538] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-300">
                Single-Ledger Topology
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display mt-1">
                How Core Departments Share One Source of Truth
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8] bg-white/5 px-3 py-1 rounded-full border border-white/10">
              ERP Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {[
              {
                title: "Procurement → Inventory",
                detail: "Approved purchase receipts automatically update warehouse bin counts and trigger 3-way invoice matching.",
                accent: "#F2B45F",
              },
              {
                title: "Inventory → Sales & Billing",
                detail: "Confirmed trade quotes reserve physical warehouse stock and issue tax-compliant accounts receivable vouchers.",
                accent: "#39B8A7",
              },
              {
                title: "Operations → General Ledger",
                detail: "Every stock transfer, manufacturing rollup, and payment reconciles directly to the balance sheet.",
                accent: "#4169F5",
              },
            ].map((node) => (
              <div key={node.title} className="rounded-2xl bg-[#131D33] border border-white/10 p-5 space-y-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: node.accent }} />
                <div className="font-bold text-white text-sm font-display">{node.title}</div>
                <p className="text-[#94A3B8] leading-relaxed">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "website-development":
      return (
        <div
          className="rounded-[28px] bg-white border border-border p-8 sm:p-11 space-y-6"
          style={{
            backgroundImage: "radial-gradient(30rem 22rem at 80% 20%, rgba(124, 58, 237, 0.08), transparent 70%)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7C3AED]">
                Multi-Device Editorial Parity
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                Headless Content Modeling &amp; Responsive Viewport Architecture
              </h3>
            </div>
            <span className="text-[11px] font-mono text-muted bg-[#F7F7F5] px-3 py-1 rounded-full border border-border">
              Next.js · Headless CMS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-3">
              {[
                { label: "01 Content Types", val: "Structured CMS schemas (Pages, Case Studies, Docs)" },
                { label: "02 Static & Edge Build", val: "Pre-rendered HTML routes with clean semantic markup" },
                { label: "03 URL & SEO Preservation", val: "301 redirect matrices & canonical metadata" },
              ].map((step) => (
                <div key={step.label} className="p-4 rounded-2xl bg-[#FAF9FD] border border-purple-200/70">
                  <div className="text-xs font-mono font-semibold text-[#7C3AED]">{step.label}</div>
                  <div className="text-xs text-[#525560] mt-1 leading-relaxed">{step.val}</div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-8 rounded-2xl bg-[#F7F7F5] border border-border p-6">
              <svg viewBox="0 0 500 200" className="w-full h-auto" fill="none">
                <rect x="16" y="14" width="330" height="172" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
                <line x1="16" y1="36" x2="346" y2="36" stroke="#F1F5F9" />
                <circle cx="32" cy="25" r="3" fill="#CBD5E1" />
                <circle cx="42" cy="25" r="3" fill="#CBD5E1" />
                <circle cx="52" cy="25" r="3" fill="#CBD5E1" />
                <rect x="34" y="54" width="136" height="12" rx="6" fill="#101114" />
                <rect x="34" y="72" width="102" height="12" rx="6" fill="#7C3AED" />
                <rect x="34" y="96" width="150" height="6" rx="3" fill="#CBD5E1" />
                <rect x="34" y="108" width="120" height="6" rx="3" fill="#E2E8F0" />
                <rect x="34" y="128" width="76" height="20" rx="10" fill="#101114" />
                <rect x="206" y="54" width="120" height="106" rx="10" fill="#F5F3FF" stroke="#DDD6FE" />

                <rect x="368" y="34" width="112" height="152" rx="16" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
                <rect x="410" y="42" width="28" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="382" y="58" width="70" height="10" rx="5" fill="#101114" />
                <rect x="382" y="74" width="52" height="10" rx="5" fill="#7C3AED" />
                <rect x="382" y="94" width="84" height="48" rx="8" fill="#F5F3FF" />
                <rect x="382" y="152" width="60" height="16" rx="8" fill="#101114" />
              </svg>
            </div>
          </div>
        </div>
      );

    case "custom-software":
      return (
        <div className="rounded-[28px] bg-[#101626] text-white p-8 sm:p-11 border border-[#1E293B] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-indigo-300">
                Data Isolation &amp; Access Control
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display mt-1">
                Relational Database Modeling &amp; Role-Based Permission Matrix
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8] bg-white/5 px-3 py-1 rounded-full border border-white/10">
              RBAC + PostgreSQL
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-[#94A3B8] font-mono uppercase">
                  <th className="py-3 pr-4">Role Persona</th>
                  <th className="py-3 px-4">Workspace Scope</th>
                  <th className="py-3 px-4">Write Permissions</th>
                  <th className="py-3 pl-4">Audit Logging</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  { role: "Operations Manager", scope: "All regional queues & dispatch", write: "Reassign, approve, export", audit: "Immutable event log" },
                  { role: "Field Technician", scope: "Assigned daily jobs only", write: "Update checklist, capture sign-off", audit: "Timestamp + user ID" },
                  { role: "Commercial Client", scope: "Own account statements & tickets", write: "Submit requests, download PDFs", audit: "Tenant-isolated row access" },
                ].map((r) => (
                  <tr key={r.role}>
                    <td className="py-3.5 pr-4 font-semibold text-white">{r.role}</td>
                    <td className="py-3.5 px-4 text-[#CBD5E1]">{r.scope}</td>
                    <td className="py-3.5 px-4 text-indigo-300">{r.write}</td>
                    <td className="py-3.5 pl-4 font-mono text-[11px] text-[#94A3B8]">{r.audit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "ai-automation":
      return (
        <div className="rounded-[28px] bg-[#EFEFF4] border border-border p-8 sm:p-11 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#059669]">
                Exception-Safe Pipeline Architecture
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                From Unstructured Document to Verified Ledger Posting
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#059669] bg-white px-3 py-1 rounded-full border border-border">
              Human Review Gate Included
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: "Stage 01", title: "Webhook / Email Ingest", desc: "Incoming vendor PDFs, CSVs, and webhook payloads queued idempotently." },
              { step: "Stage 02", title: "Structured Parsing", desc: "Line items, tax identifiers, and PO numbers extracted into typed JSON." },
              { step: "Stage 03", title: "Rule Validation Gate", desc: "Amounts cross-checked against open POs; discrepancies routed for review." },
              { step: "Stage 04", title: "ERP & Slack Dispatch", desc: "Verified entries posted to the ledger with complete source document links." },
            ].map((stage) => (
              <div key={stage.step} className="rounded-2xl bg-white border border-border p-5 space-y-2 shadow-subtle">
                <div className="text-[11px] font-mono font-semibold text-[#059669]">{stage.step}</div>
                <div className="text-sm font-bold text-foreground font-display">{stage.title}</div>
                <p className="text-xs text-[#525560] leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "ecommerce-development":
      return (
        <div className="rounded-[28px] bg-white border border-border p-8 sm:p-11 space-y-6">
          <div className="pb-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E11D48]">
                Commercial Ordering Flow
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                Trade Account Pricing &amp; Multi-Warehouse Allocation
              </h3>
            </div>
            <span className="text-[11px] font-mono text-muted bg-[#FFF1F2] px-3 py-1 rounded-full border border-rose-200">
              B2B + D2C Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Account-Specific Price Books", desc: "Authenticated trade buyers automatically view contract tier discounts, minimum order quantities, and custom SKU bundles." },
              { title: "Net-30 Credit Terms", desc: "Checkout validates remaining credit limits against the accounting ledger before issuing automated sales orders." },
              { title: "Multi-Warehouse Splitting", desc: "Orders route dynamically across regional hubs based on proximity and real-time physical stock availability." },
            ].map((item, i) => (
              <div key={item.title} className="p-5 rounded-2xl bg-[#FAFBFD] border border-border space-y-2">
                <div className="text-xs font-mono text-[#E11D48] font-semibold">0{i + 1}</div>
                <div className="text-base font-bold text-foreground font-display">{item.title}</div>
                <p className="text-xs text-[#525560] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "cloud-devops":
      return (
        <div className="rounded-[28px] bg-[#0B1221] text-white p-8 sm:p-11 border border-[#1C2538] space-y-6">
          <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-300">
                Resilient Cloud Architecture
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display mt-1">
                Private VPC Network Isolation &amp; Disaster Recovery Plan
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8] bg-white/5 px-3 py-1 rounded-full border border-white/10">
              Infrastructure as Code
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {[
              { title: "Zero-Downtime CI/CD", desc: "Automated container builds, migration dry-runs, and blue-green traffic switching with instant rollback." },
              { title: "Replicated Database Tier", desc: "Primary relational cluster paired with automated synchronous standby replicas in separate availability zones." },
              { title: "Encrypted Off-Site Backups", desc: "Automated daily point-in-time recovery snapshots verified for restoration integrity." },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl bg-[#131D33] border border-white/10 p-5 space-y-2">
                <div className="font-bold text-white text-sm font-display">{card.title}</div>
                <p className="text-[#94A3B8] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "ui-ux-design":
      return (
        <div className="rounded-[28px] bg-white border border-border p-8 sm:p-11 space-y-6">
          <div className="pb-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7C3AED]">
                Design Tokens &amp; Ergonomics
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                Consistent Visual Systems Built Directly for Engineering Handoff
              </h3>
            </div>
            <span className="text-[11px] font-mono text-muted bg-[#F5F3FF] px-3 py-1 rounded-full border border-purple-200">
              Figma → Tailwind/React
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Semantic Token Scale", desc: "Standardized typography scales, contrast ratios, border radii, and state tokens exported directly into CSS/Tailwind." },
              { title: "Workflow Simplification", desc: "Eliminating redundant modal hops and cluttered tables so operational staff complete daily tasks cleanly." },
              { title: "Accessible Component Specs", desc: "Keyboard navigation, focus states, and WCAG 2.1 AA contrast engineered into every interactive pattern." },
            ].map((item, i) => (
              <div key={item.title} className="p-5 rounded-2xl bg-[#FAF9FD] border border-purple-200/70 space-y-2">
                <div className="text-xs font-mono text-[#7C3AED] font-semibold">0{i + 1}</div>
                <div className="text-base font-bold text-foreground font-display">{item.title}</div>
                <p className="text-xs text-[#525560] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "meta-ads":
      return (
        <div className="rounded-[28px] bg-[#0B1221] text-white p-8 sm:p-11 border border-[#1C2538] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-300">
                Full-Funnel Campaign Architecture
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display mt-1">
                From First Impression to Tracked Sale
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8] bg-white/5 px-3 py-1 rounded-full border border-white/10">
              Facebook · Instagram · WhatsApp
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            {[
              { title: "Awareness", detail: "Reels, Stories and video ads reach new audiences built from interests and lookalikes of your best customers." },
              { title: "Consideration", detail: "Carousel and catalog ads retarget people who engaged, watched, or visited your website." },
              { title: "Conversion", detail: "Lead forms, Click-to-WhatsApp and landing pages capture enquiries and purchases." },
              { title: "Measurement", detail: "Pixel + Conversions API feed real leads and orders back to Meta and your reporting dashboard." },
            ].map((item, i) => (
              <div key={item.title} className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2">
                <div className="text-[11px] font-mono text-blue-300">Stage 0{i + 1}</div>
                <div className="text-sm font-bold font-display">{item.title}</div>
                <p className="text-[#94A3B8] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "affiliate-marketing":
      return (
        <div className="rounded-[28px] bg-white border border-border p-8 sm:p-11 space-y-6">
          <div className="pb-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#059669]">
                Performance Partner Program
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                Partners Promote. Orders Are Validated. Commissions Are Paid.
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#047857] bg-[#ECFDF5] px-3 py-1 rounded-full border border-emerald-200">
              Pay Only for Results
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Recruit & Equip Partners", desc: "Creators, publishers, coupon sites and loyal customers get unique links, codes, banners and product feeds." },
              { title: "Track & Validate", desc: "Server-side tracking matches every click and code to real orders, reversing returns, cancellations and fraud." },
              { title: "Reward & Scale", desc: "Automated monthly payouts, tiered commissions for top performers, and partner-level performance reporting." },
            ].map((item, i) => (
              <div key={item.title} className="p-5 rounded-2xl bg-[#F6FDF9] border border-emerald-200/70 space-y-2">
                <div className="text-xs font-mono text-[#059669] font-semibold">0{i + 1}</div>
                <div className="text-base font-bold text-foreground font-display">{item.title}</div>
                <p className="text-xs text-[#525560] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "it-consulting":
    case "it-support":
    default:
      return (
        <div className="rounded-[28px] bg-[#EFEFF4] border border-border p-8 sm:p-11 space-y-6">
          <div className="pb-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#D97706]">
                Structured Escalation Governance
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground mt-1">
                Direct Engineering Escalation Without Helpdesk Runarounds
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#B45309] bg-white px-3 py-1 rounded-full border border-amber-200">
              SLA-Backed Continuity
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Tier 1: Operational Triage", desc: "Access provisioning, SaaS license audits, workstation onboarding, and daily user troubleshooting." },
              { title: "Tier 2: Systems Engineering", desc: "Database debugging, webhook exception resolution, ERP permissions, and integration patching." },
              { title: "Asset & Vendor Governance", desc: "Centralized hardware ledger, security patch policies, and vendor renewal rationalization." },
            ].map((tier, i) => (
              <div key={tier.title} className="rounded-2xl bg-white border border-border p-5 space-y-2 shadow-subtle">
                <div className="text-[11px] font-mono font-semibold text-[#D97706]">Tier 0{i + 1}</div>
                <div className="text-sm font-bold text-foreground font-display">{tier.title}</div>
                <p className="text-xs text-[#525560] leading-relaxed">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
