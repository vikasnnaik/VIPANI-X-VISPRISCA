export interface FeatureItem {
  id: string;
  category: string;
  title: string;
  explanation: string;
  businessValue: string;
  relatedServiceSlug: string;
  relatedServiceName: string;
  keyHighlights: string[];
}

export const featuresCategories = [
  "Business Management",
  "ERP & Operations",
  "Website & Digital Experience",
  "Custom Software",
  "Automation & AI",
  "Integrations",
  "Analytics & Reporting",
  "Cloud & Infrastructure",
];

export const featuresData: FeatureItem[] = [
  // Business Management
  {
    id: "multi-entity-gl",
    category: "Business Management",
    title: "Multi-Entity General Ledger & Currency",
    explanation:
      "Maintain centralized accounting for multiple holding companies, subsidiaries, or legal entities with automated inter-company eliminations and real-time consolidated financial statements.",
    businessValue: "Eliminates weeks of spreadsheet-based consolidation and provides an auditable financial picture across all operating units.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Automated inter-company transactions", "Multi-currency revaluations", "Configurable fiscal calendars", "Audit trail logging"],
  },
  {
    id: "statutory-tax-compliance",
    category: "Business Management",
    title: "Statutory Tax & Localization Engine",
    explanation:
      "Pre-configured tax rules for GST, VAT, state sales taxes, and withholding rules applied automatically during invoice generation.",
    businessValue: "Guarantees tax compliance, prevents costly calculation errors, and simplifies periodic return filings.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Automated tax breakdown on line items", "Tax exemption certificate management", "Export-ready tax summaries", "Statutory audit reports"],
  },

  // ERP & Operations
  {
    id: "multi-location-inventory",
    category: "ERP & Operations",
    title: "Multi-Location Inventory & Warehouse Control",
    explanation:
      "Real-time tracking of stock levels across regional distribution hubs, transit trucks, and retail stores with automated inter-warehouse transfer workflows.",
    businessValue: "Prevents stockouts, optimizes storage space, and reduces working capital locked in excess inventory.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Batch & serial number tracking", "Bin and rack location mapping", "Automated stock valuation (FIFO/Average)", "Barcode picking and cycle counts"],
  },
  {
    id: "bom-cost-rollups",
    category: "ERP & Operations",
    title: "Multi-Level Bill of Materials (BOM) & Routing",
    explanation:
      "Calculate exact production costs by rolling up raw materials, machine run times, labor rates, and subcontracting expenses for every manufactured item.",
    businessValue: "Protects manufacturing margins against fluctuating raw material prices and prevents unprofitable custom production runs.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Dynamic material price recalculation", "Scrap & yield percentage tracking", "Workstation routing schedules", "Production work order dispatch"],
  },
  {
    id: "automated-po-matching",
    category: "ERP & Operations",
    title: "Procurement & 3-Way Invoice Matching",
    explanation:
      "Automates comparison between Purchase Orders, Goods Receipt Notes (GRN), and vendor invoices before disbursements are approved.",
    businessValue: "Eliminates billing discrepancies, prevents duplicate payments, and enforces strict corporate approval hierarchies.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Multi-level approval matrices", "Variance threshold tolerance settings", "Vendor payment terms tracking", "Automated reorder triggers"],
  },

  // Website & Digital Experience
  {
    id: "headless-cms-block-builder",
    category: "Website & Digital Experience",
    title: "Headless CMS & Modular Content Architecture",
    explanation:
      "Structured content modeling in modern headless systems (Sanity/Strapi) connected to a Next.js frontend, enabling marketing teams to edit text and launch pages without developers.",
    businessValue: "Empowers marketing and leadership to update content in minutes while maintaining strict visual design standards and lightning-fast load times.",
    relatedServiceSlug: "website-development",
    relatedServiceName: "Website Development",
    keyHighlights: ["Live side-by-side editing previews", "Role-based editorial permissions", "Zero risk of breaking frontend CSS", "Instant global CDN deployment"],
  },
  {
    id: "technical-seo-core-vitals",
    category: "Website & Digital Experience",
    title: "Technical SEO & Sub-Second Core Web Vitals",
    explanation:
      "Semantic HTML5 structure, schema.org JSON-LD microdata, automated XML sitemaps, and optimized asset delivery scoring 95+ on Google Lighthouse.",
    businessValue: "Increases organic search rankings, lowers ad acquisition costs, and dramatically reduces mobile bounce rates.",
    relatedServiceSlug: "website-development",
    relatedServiceName: "Website Development",
    keyHighlights: ["Structured rich snippet markup", "Automated WebP/AVIF image compression", "Proper canonical & OpenGraph tags", "Sub-second initial paint times"],
  },

  // Custom Software
  {
    id: "role-based-portals",
    category: "Custom Software",
    title: "Role-Based Operations & Partner Consoles",
    explanation:
      "Bespoke web applications featuring strict authorization matrices separating administrative directors, operational staff, field workers, and external clients.",
    businessValue: "Replaces fragmented spreadsheets with a secure single application that gives each team member only the data and tools they need.",
    relatedServiceSlug: "custom-software",
    relatedServiceName: "Custom Software Development",
    keyHighlights: ["Granular permission policies", "Audit logging of critical actions", "Clean, high-density data tables", "Fast keyboard navigation workflows"],
  },
  {
    id: "offline-field-sync",
    category: "Custom Software",
    title: "Offline-Ready Field Data Synchronization",
    explanation:
      "Progressive web application capabilities allowing field inspectors, drivers, and technicians to input records and photos in areas with zero cellular reception.",
    businessValue: "Ensures field operations continue uninterrupted regardless of network connectivity, syncing data seamlessly once online.",
    relatedServiceSlug: "custom-software",
    relatedServiceName: "Custom Software Development",
    keyHighlights: ["IndexedDB local client storage", "Conflict-resolution sync queues", "Photo compression and background upload", "Digital signature collection"],
  },

  // Automation & AI
  {
    id: "intelligent-document-extraction",
    category: "Automation & AI",
    title: "Intelligent Document Processing (IDP)",
    explanation:
      "Machine learning pipelines that parse incoming vendor invoices, bills of lading, and purchase order PDFs, extracting line items and posting directly to ERPs.",
    businessValue: "Cuts invoice processing time from 20 minutes to under 30 seconds per document while eliminating manual keystroke errors.",
    relatedServiceSlug: "ai-automation",
    relatedServiceName: "AI & Automation",
    keyHighlights: ["Confidence scoring thresholds", "Human-in-the-loop review queues", "Zero-data-retention enterprise privacy", "Continuous accuracy validation"],
  },
  {
    id: "event-driven-webhooks",
    category: "Automation & AI",
    title: "Event-Driven Workflow Automation Engine",
    explanation:
      "Automated cross-system pipelines that trigger actions across CRM, ERP, warehouse logistics, and communication channels (Slack/WhatsApp/Email) on key events.",
    businessValue: "Keeps all departments synchronized instantly without waiting for daily batch updates or manual email notifications.",
    relatedServiceSlug: "ai-automation",
    relatedServiceName: "AI & Automation",
    keyHighlights: ["Automated retry logic & error queues", "Detailed transaction execution logs", "Sub-second webhook execution", "Multi-condition branching rules"],
  },

  // Integrations
  {
    id: "rest-graphql-bridges",
    category: "Integrations",
    title: "Custom REST & GraphQL Integration Middleware",
    explanation:
      "Secure API layers that bridge legacy databases, third-party logistics (3PL) carriers, banking networks, and modern cloud applications.",
    businessValue: "Connects your software ecosystem without forcing the replacement of working, established legacy systems.",
    relatedServiceSlug: "custom-software",
    relatedServiceName: "Custom Software Development",
    keyHighlights: ["OpenAPI / Swagger documentation", "Rate-limiting and request throttling", "Encrypted payload transmission", "Bi-directional synchronization"],
  },
  {
    id: "banking-payment-gateways",
    category: "Integrations",
    title: "Automated Bank Feeds & Multi-Gateway Sync",
    explanation:
      "Direct API integrations with corporate banking portals and payment processors (Stripe, Razorpay, PayPal) that automatically reconcile settlements into ledgers.",
    businessValue: "Eliminates tedious manual bank statement matching and provides leadership with true daily cash balance visibility.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Automated statement ingestion", "Rule-based ledger matching", "Multi-currency fee calculations", "Instant payment reconciliation"],
  },

  // Analytics & Reporting
  {
    id: "executive-bi-dashboards",
    category: "Analytics & Reporting",
    title: "Real-Time Executive KPI Dashboards",
    explanation:
      "Unified business intelligence interfaces providing directors with live metrics across revenue, departmental gross margins, pending shipments, and cash runway.",
    businessValue: "Enables proactive executive decision-making based on current-day reality rather than 3-week-old historical reports.",
    relatedServiceSlug: "erp-solutions",
    relatedServiceName: "ERP Solutions",
    keyHighlights: ["Interactive date range & entity filters", "Automated scheduled PDF digests", "Custom KPI formula builders", "Export to Excel and CSV"],
  },

  // Cloud & Infrastructure
  {
    id: "zero-downtime-cicd",
    category: "Cloud & Infrastructure",
    title: "Zero-Downtime Deployment & CI/CD Pipelines",
    explanation:
      "Containerized Docker deployments on managed cloud infrastructure with automated automated testing gates and blue/green traffic cutover.",
    businessValue: "Allows engineering to ship improvements, bug fixes, and security patches without causing service downtime during business hours.",
    relatedServiceSlug: "cloud-devops",
    relatedServiceName: "Cloud & DevOps",
    keyHighlights: ["Automated rollback triggers", "Ephemeral staging environments", "Automated security dependency scans", "GitHub Actions workflows"],
  },
  {
    id: "disaster-recovery-backups",
    category: "Cloud & Infrastructure",
    title: "Multi-Zone High Availability & Point-in-Time Recovery",
    explanation:
      "Cloud database clusters with automated multi-zone replication, hourly snapshot backups, and point-in-time restoration capabilities.",
    businessValue: "Ensures mission-critical operational data is fully protected against hardware failure, human mistakes, or regional cloud outages.",
    relatedServiceSlug: "cloud-devops",
    relatedServiceName: "Cloud & DevOps",
    keyHighlights: ["Sub-5-minute failover replication", "Point-in-time snapshot recovery", "Encrypted at-rest and in-transit storage", "Quarterly disaster recovery testing"],
  },
];
