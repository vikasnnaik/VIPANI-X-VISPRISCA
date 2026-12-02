export interface SolutionDetail {
  slug: string;
  title: string;
  problemStatement: string;
  headline: string;
  description: string;
  targetOutcomes: string[];
  keyCapabilities: string[];
  recommendedServices: {
    title: string;
    slug: string;
  }[];
  exampleWorkflow: {
    before: string;
    after: string;
  };
}

export const solutionsData: SolutionDetail[] = [
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    problemStatement: "Manual data entry, repetitive copy-pasting between systems, and slow approval bottlenecks.",
    headline: "Eliminate repetitive tasks and streamline daily business workflows.",
    description:
      "When staff spend hours manually copying invoice numbers, re-entering order records, and chasing email sign-offs, operational velocity grinds to a halt. We design automated event pipelines that connect your software and run recurring tasks reliably without human intervention.",
    targetOutcomes: [
      "Eliminate hundreds of monthly administrative data-entry hours",
      "Process invoices and purchase approvals in minutes instead of days",
      "Prevent human data-entry typos and missed order notifications",
      "Free valuable staff to focus on customer relationships and revenue",
    ],
    keyCapabilities: [
      "Automated PDF document data extraction (invoices, POs, receipts)",
      "Multi-step approval matrices with automated mobile sign-off alerts",
      "Cross-system database synchronization via webhooks",
      "Automated scheduled batch reporting and customer status notifications",
    ],
    recommendedServices: [
      { title: "AI & Automation", slug: "ai-automation" },
      { title: "Custom Software", slug: "custom-software" },
    ],
    exampleWorkflow: {
      before: "Vendor emails PDF invoice → Staff manually reads line items → Manually keys data into accounting → Emails manager for approval.",
      after: "PDF arrives in inbox → Automated parser extracts items & verifies against PO → Auto-notifies manager on mobile → Auto-posts to ledger upon 1-click approval.",
    },
  },
  {
    slug: "business-management",
    title: "Business Management",
    problemStatement: "Fragmented systems, inconsistent operational data, and lack of unified company oversight.",
    headline: "Unify company operations into one cohesive, auditable management system.",
    description:
      "As a company grows, different departments adopt disconnected tools. Finance uses one spreadsheet, warehouse uses another database, and sales uses isolated software. We unify these functions into a coordinated ERP architecture.",
    targetOutcomes: [
      "Single source of verified operational and financial truth",
      "Real-time visibility into company cash flow, margins, and stock",
      "Standardized departmental processes and audit-ready records",
      "Smooth multi-entity and multi-location management",
    ],
    keyCapabilities: [
      "Centralized general ledger and multi-currency accounting",
      "Unified inventory and multi-hub warehouse control",
      "Integrated procurement, vendor scorecards, and payment workflows",
      "Executive KPI dashboards and departmental profitability analysis",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "IT Consulting", slug: "it-consulting" },
    ],
    exampleWorkflow: {
      before: "Each department updates its own spreadsheet at week's end; monthly numbers take 14 days to reconcile.",
      after: "Every transaction instantly reflects across accounting, inventory, and sales in real time with complete auditability.",
    },
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    problemStatement: "Outdated legacy infrastructure, paper-based workflows, and inability to support modern digital customer expectations.",
    headline: "Modernize legacy systems into resilient, cloud-connected digital operations.",
    description:
      "Digital transformation is not about buying trendy tools—it is about systematically dismantling technical debt, digitizing manual bottlenecks, and ensuring your business infrastructure can support long-term commercial growth.",
    targetOutcomes: [
      "Retire fragile on-premise legacy servers and paper logs",
      "Empower employees with modern web and mobile-accessible tools",
      "Launch digital channels that attract and retain modern B2B buyers",
      "Establish resilient, cloud-native security and backup protocols",
    ],
    keyCapabilities: [
      "Legacy software refactoring and cloud migration",
      "Paperless workflow digitization and electronic sign-offs",
      "Modern API development connecting legacy databases with cloud tools",
      "Staff change management, documentation, and operational onboarding",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "Cloud & DevOps", slug: "cloud-devops" },
      { title: "Website Development", slug: "website-development" },
    ],
    exampleWorkflow: {
      before: "Orders rely on physical paper job sheets handed between office, warehouse, and dispatch.",
      after: "Orders update digitally in real time on tablets with barcode scanning and instant status updates.",
    },
  },
  {
    slug: "operational-efficiency",
    title: "Operational Efficiency",
    problemStatement: "Friction between departments, redundant data handoffs, and long turnaround times.",
    headline: "Remove friction from daily operations and accelerate task execution.",
    description:
      "When internal software requires 15 confusing clicks to complete a routine task, staff lose momentum and errors accumulate. We design lean custom software and streamline business processes for maximum clarity and speed.",
    targetOutcomes: [
      "Cut task completion time by over 50% for high-frequency operations",
      "Eliminate double-handling of customer records and shipment manifests",
      "Standardize standard operating procedures (SOPs) directly into software",
      "Improve employee satisfaction and accelerate new hire onboarding",
    ],
    keyCapabilities: [
      "Custom internal operations consoles and dispatch boards",
      "Streamlined UI/UX redesigns for complex enterprise forms",
      "Automated task queue routing and priority escalation",
      "Mobile-optimized interfaces for warehouse and field personnel",
    ],
    recommendedServices: [
      { title: "Custom Software", slug: "custom-software" },
      { title: "UI/UX Design", slug: "ui-ux-design" },
    ],
    exampleWorkflow: {
      before: "Warehouse staff enter product details on computer terminals, print paperwork, and manually deliver sheets to dispatch.",
      after: "Field staff scan barcodes on mobile devices, instantly validating inventory and generating shipping labels automatically.",
    },
  },
  {
    slug: "customer-management",
    title: "Customer Management",
    problemStatement: "Scattered customer inquiries, missed quote follow-ups, and slow support resolution times.",
    headline: "Deliver responsive, professional experiences throughout the customer lifecycle.",
    description:
      "Connecting lead intake, commercial quoting, contract execution, customer portal access, and ongoing support into an integrated digital journey.",
    targetOutcomes: [
      "Fast, accurate quote generation tied to live inventory availability",
      "Self-service portal access for clients to review statements and orders",
      "Unified customer interaction history across sales, ops, and accounting",
      "Automated reminders for contract renewals and pending approvals",
    ],
    keyCapabilities: [
      "Integrated CRM and quotation-to-invoice automation",
      "Secure B2B customer self-service portals",
      "Automated support ticket routing and SLA tracking",
      "Customer communication logs and document repositories",
    ],
    recommendedServices: [
      { title: "Custom Software", slug: "custom-software" },
      { title: "ERP Solutions", slug: "erp-solutions" },
    ],
    exampleWorkflow: {
      before: "Client emails asking for past invoice copy; accounting spends 20 minutes finding and emailing PDF.",
      after: "Client logs into secure portal and downloads historical invoices, statements, and shipment tracking in seconds.",
    },
  },
  {
    slug: "inventory-supply-chain",
    title: "Inventory & Supply Chain",
    problemStatement: "Warehouse stockouts, phantom inventory, delayed supplier receipts, and manual PO creation.",
    headline: "Achieve accurate multi-location inventory control and seamless fulfillment.",
    description:
      "Unifying warehouse tracking, supplier purchase orders, and sales order allocations into a synchronized inventory management system.",
    targetOutcomes: [
      "Accurate real-time stock levels across all warehouse facilities",
      "Automated reorder triggers before critical inventory runs out",
      "3-way matching between purchase orders, goods receipts, and vendor bills",
      "Elimination of costly stockouts and dead capital in excess stock",
    ],
    keyCapabilities: [
      "Multi-warehouse and inter-facility stock transfer management",
      "Batch, serial number, and expiration date tracking",
      "Barcode scanning and mobile pick-pack-ship workflows",
      "Vendor quotation and purchase order approval matrices",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "E-commerce Development", slug: "ecommerce-development" },
    ],
    exampleWorkflow: {
      before: "Physical counts happen once a year; warehouse discoveries of stockouts halt customer shipments unexpectedly.",
      after: "Cycle counts and automated minimum threshold alerts notify procurement before inventory drops below safety buffers.",
    },
  },
  {
    slug: "digital-commerce",
    title: "Digital Commerce",
    problemStatement: "Slow phone and email ordering for wholesale clients, catalog errors, and manual payment reconciliations.",
    headline: "Modernize B2B ordering and digital commercial transactions.",
    description:
      "Enable wholesale trade accounts and retail customers to browse catalogs, verify contract pricing, place bulk orders, and pay seamlessly.",
    targetOutcomes: [
      "24/7 self-service ordering for trade clients without sales rep delays",
      "Automated Net-terms credit limits and invoice generation",
      "Real-time stock reservation preventing orders for out-of-stock items",
      "Seamless payment gateway integration and automatic ledger reconciliation",
    ],
    keyCapabilities: [
      "B2B wholesale portals with customer-specific price tiers",
      "Bulk SKU quick-order entry and recurring order re-ordering",
      "Multi-currency payment gateways and trade credit terms",
      "Automated warehouse packing slip and shipping label generation",
    ],
    recommendedServices: [
      { title: "E-commerce Development", slug: "ecommerce-development" },
      { title: "Website Development", slug: "website-development" },
      { title: "Meta Ads Management", slug: "meta-ads" },
      { title: "Affiliate Marketing", slug: "affiliate-marketing" },
    ],
    exampleWorkflow: {
      before: "Commercial customer calls sales rep to ask for price list, waits 4 hours for quote, then emails purchase order.",
      after: "Customer logs in, views their pre-negotiated tier prices, enters SKUs, and submits order with instant confirmation.",
    },
  },
  {
    slug: "data-reporting",
    title: "Data & Reporting",
    problemStatement: "Operating blind without real-time data, waiting weeks for manual month-end financial digests.",
    headline: "Gain clear, real-time visibility into your business metrics and operational performance.",
    description:
      "Replacing chaotic collections of local spreadsheets with unified business intelligence, automated executive digests, and auditable data pipelines.",
    targetOutcomes: [
      "Daily executive dashboards displaying cash flow, margins, and open orders",
      "Automated weekly email digests summarizing operational KPIs",
      "Granular departmental profitability and job costing analytics",
      "Audit-ready financial reports that satisfy lenders, investors, and boards",
    ],
    keyCapabilities: [
      "Custom business intelligence dashboards (Metabase, PowerBI, custom web)",
      "Automated data pipeline extraction from ERP, CRM, and bank feeds",
      "Departmental margin and employee resource utilization tracking",
      "Scheduled PDF executive summary distributions",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "Custom Software", slug: "custom-software" },
    ],
    exampleWorkflow: {
      before: "Executive team meets on the 20th of the month to review outdated numbers from the previous month.",
      after: "Leadership reviews live daily dashboards tracking current-week gross margins, pending shipments, and cash balances.",
    },
  },
];
