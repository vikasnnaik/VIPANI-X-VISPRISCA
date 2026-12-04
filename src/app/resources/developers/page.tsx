import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Terminal, Code, Cpu, GitBranch, Key, Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Developer Documentation & API Architecture | Vipani Resources",
  description:
    "REST and GraphQL integration patterns, webhook architecture and sample payloads used in Vipani implementations.",
  path: "/resources/developers",
});

export default function DevelopersPage() {
  const apiModules = [
    {
      name: "Orders & Commercial Fulfillment API",
      endpoint: "POST /api/v1/orders/create",
      description: "Ingest sales orders from external B2B storefronts, validate inventory reservation, and dispatch to warehouse queue.",
      samplePayload: `{
  "client_reference_id": "PO-90421",
  "customer_account_id": "ACC_4892",
  "warehouse_fulfillment_hub": "HUB-EAST-01",
  "payment_terms": "NET_30",
  "line_items": [
    {
      "sku": "IND-701",
      "quantity": 25,
      "contract_unit_price": 490.00
    }
  ]
}`,
    },
    {
      name: "Inventory Multi-Warehouse Stock Query",
      endpoint: "GET /api/v1/inventory/availability?sku=IND-701",
      description: "Query real-time available, reserved, and incoming inventory across all connected storage facilities.",
      samplePayload: `{
  "sku": "IND-701",
  "total_on_hand": 1420,
  "allocated_reserved": 180,
  "available_to_promise": 1240,
  "locations": [
    { "hub_id": "HUB-MAIN-01", "available": 840 },
    { "hub_id": "HUB-NORTH-02", "available": 400 }
  ]
}`,
    },
    {
      name: "Webhook Event Dispatcher Schema",
      endpoint: "EVENT: order.payment_settled",
      description: "Triggered instantly when credit card settlements or bank wire transfers reconcile successfully against an open ledger invoice.",
      samplePayload: `{
  "event_id": "evt_99214819",
  "timestamp": "2026-11-30T14:20:00Z",
  "event_type": "invoice.settlement_reconciled",
  "data": {
    "invoice_number": "INV-2026-8812",
    "settled_amount": 14850.00,
    "currency": "USD",
    "general_ledger_status": "POSTED"
  }
}`,
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted flex items-center space-x-2">
              <Link href="/resources" className="hover:text-foreground">Resources</Link>
              <span>/</span>
              <span className="text-brand-600 font-semibold">Developer Documentation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Integration architecture and API frameworks.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Explore the technical integration specifications, webhook event models, and authentication conventions used across software platforms and ERP bridges engineered by Vipani.
            </p>
          </div>

          {/* Core Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-xl border border-border space-y-2">
              <Key className="w-5 h-5 text-brand-600 mb-1" />
              <h3 className="text-sm font-bold text-foreground">Token & HMAC Authentication</h3>
              <p className="text-xs text-muted leading-relaxed">
                All REST endpoints enforce scoped Bearer tokens with sha256 HMAC payload signatures on outgoing webhooks.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-border space-y-2">
              <GitBranch className="w-5 h-5 text-brand-600 mb-1" />
              <h3 className="text-sm font-bold text-foreground">Idempotent Webhooks</h3>
              <p className="text-xs text-muted leading-relaxed">
                Every event payload contains unique UUIDs to guarantee safe retry handling without duplicate ledger transactions.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-border space-y-2">
              <Terminal className="w-5 h-5 text-brand-600 mb-1" />
              <h3 className="text-sm font-bold text-foreground">OpenAPI / Swagger Specs</h3>
              <p className="text-xs text-muted leading-relaxed">
                Complete typed JSON schemas and SDK generators provided for internal client engineering teams.
              </p>
            </div>
          </div>

          {/* API Schemas & Sample Payloads */}
          <div className="space-y-8 pt-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
                Sample API Architecture
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-display">
                Representative Integration Endpoints
              </h2>
            </div>

            <div className="space-y-8">
              {apiModules.map((api) => (
                <div key={api.name} className="p-7 bg-white rounded-2xl border border-border space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-border gap-2">
                    <h3 className="text-lg font-bold text-foreground font-display">{api.name}</h3>
                    <code className="text-xs font-mono bg-[#F7F8FA] px-3 py-1 rounded border border-border text-foreground">
                      {api.endpoint}
                    </code>
                  </div>

                  <p className="text-xs text-muted leading-relaxed">{api.description}</p>

                  <div className="bg-[#101114] text-white p-4 rounded-xl font-mono text-xs overflow-x-auto border border-white/10">
                    <pre>
                      <code>{api.samplePayload}</code>
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="p-10 bg-[#101114] text-white rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold font-display mb-2">
                Need to integrate an existing internal database or custom API?
              </h3>
              <p className="text-sm text-[#8C90A0]">
                We build dependable middleware bridges that keep legacy databases and modern cloud applications synchronized.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-[#101114] font-mono text-xs font-semibold hover:bg-brand-500 hover:text-white transition-colors shrink-0"
            >
              Consult an Integration Architect
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
