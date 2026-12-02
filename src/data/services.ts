export interface ServiceModule {
  name: string;
  description: string;
  features: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceUseCase {
  industry: string;
  scenario: string;
  solution: string;
  outcome: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  categoryTag: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  overviewText: string[];
  capabilities: {
    title: string;
    description: string;
    deliverables: string[];
  }[];
  modules?: ServiceModule[];
  benefits: {
    title: string;
    description: string;
  }[];
  useCases: ServiceUseCase[];
  deliveryProcess: {
    step: string;
    title: string;
    description: string;
  }[];
  pricingGuidance: {
    model: string;
    description: string;
    keyFactors: string[];
    startingNote?: string;
  };
  technologies: string[];
  faqs: ServiceFAQ[];
  relatedResources: {
    title: string;
    type: string;
    href: string;
  }[];
  videoDemoId?: string;
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "erp-solutions",
    title: "ERP Solutions",
    categoryTag: "Enterprise Systems",
    tagline: "Unify business operations into a single dependable system of record.",
    heroHeadline: "Modernize operations with connected, dependable ERP systems.",
    heroDescription:
      "We help growing companies evaluate, implement, customize, and integrate enterprise resource planning systems that connect finance, inventory, sales, and procurement into an accurate, auditable workflow.",
    overviewText: [
      "Disconnected spreadsheets and isolated legacy software slow down operations and compound data errors. When your inventory warehouse doesn't communicate with your accounting ledger, leadership lacks accurate daily visibility into cash flow and margins.",
      "Vipani provides end-to-end ERP consulting, business process mapping, implementation, data migration, and ongoing maintenance. We specialize in configuring open, flexible, and scalable ERP architectures (such as Odoo, ERPNext, NetSuite, and tailored cloud foundations) configured strictly around your daily business workflows.",
    ],
    capabilities: [
      {
        title: "ERP Consulting & Architecture",
        description: "Evaluating your existing business processes, identifying bottlenecks, and selecting the right ERP platform without vendor bias.",
        deliverables: ["Process mapping audit", "Platform selection matrix", "Phased implementation roadmap", "TCO & licensing analysis"],
      },
      {
        title: "Implementation & Configuration",
        description: "Hands-on setup, workflow configuration, user permission roles, and tailored business logic matching your operational rules.",
        deliverables: ["Core module setup", "Custom field & document schemas", "Automated approval hierarchies", "Tax & statutory localization"],
      },
      {
        title: "Data Migration & Cleansing",
        description: "Extracting historical ledgers, customer records, vendor catalogs, and SKU inventories with strict reconciliation checks.",
        deliverables: ["Data mapping templates", "Data cleansing scripts", "Trial balance reconciliation", "Historical ledger migration"],
      },
      {
        title: "ERP Integration & APIs",
        description: "Connecting your ERP with banks, e-commerce storefronts, payment gateways, CRM, logistics couriers, and legacy databases.",
        deliverables: ["REST & GraphQL webhooks", "Bank feed integration", "Storefront stock synchronization", "Shipping carrier dispatch APIs"],
      },
      {
        title: "Training & Post-Launch Support",
        description: "Dedicated onboarding for accounting, warehouse, and operational teams, accompanied by proactive ongoing maintenance.",
        deliverables: ["Role-specific user guides", "Admin operational training", "SLA maintenance retainers", "Continuous system enhancements"],
      },
    ],
    modules: [
      {
        name: "Finance & Accounting",
        description: "General ledger, accounts payable/receivable, multi-currency support, automated bank reconciliation, and real-time financial statements.",
        features: ["Multi-company consolidation", "Automated asset depreciation", "Tax compliance & GST/VAT readiness", "Cashflow forecasting"],
      },
      {
        name: "Inventory & Warehousing",
        description: "Multi-location inventory tracking, inter-warehouse transfers, barcode scanning, and automated reorder threshold rules.",
        features: ["Batch and serial number tracking", "Bin and rack location management", "Stock valuation (FIFO/LIFO/Average)", "Automated drop-shipment routing"],
      },
      {
        name: "Procurement & Sourcing",
        description: "Vendor quotation management, purchase order approval matrices, automated 3-way matching, and supplier scoring.",
        features: ["Request for Quotation (RFQ) workflows", "Purchase order multi-level sign-offs", "Goods receipt notes (GRN) verification", "Supplier billing reconciliation"],
      },
      {
        name: "Sales & CRM Integration",
        description: "Customer price books, quotation-to-order automation, credit limits, order status tracking, and automated invoice delivery.",
        features: ["Tiered commercial discount rules", "Customer credit threshold checks", "Quotation version history", "Contract renewal reminders"],
      },
      {
        name: "Manufacturing & Production",
        description: "Multi-level Bill of Materials (BOM), production work orders, machine capacity planning, and shop-floor scheduling.",
        features: ["BOM cost rollups", "Routing & workstation scheduling", "Scrap & yield tracking", "Subcontracting operation logs"],
      },
      {
        name: "HR & Payroll",
        description: "Employee directories, attendance logging, leave approvals, payroll generation, and statutory deduction compliance.",
        features: ["Direct deposit payroll batches", "Leave entitlement calculation", "Timesheet project allocation", "Expense claim approvals"],
      },
    ],
    benefits: [
      {
        title: "Single Source of Operational Truth",
        description: "Eliminate multiple conflicting spreadsheet versions and give management accurate, real-time numbers across every department.",
      },
      {
        title: "Reduced Stockouts and Carrying Costs",
        description: "Gain live visibility into inventory across warehouses, preventing embarrassing delays and unallocated warehouse capital.",
      },
      {
        title: "Accelerated Billing Cycles",
        description: "Close out monthly accounting in hours instead of weeks through automated bank reconciliation and instant ledger posting.",
      },
      {
        title: "Scalable Operations Without Staff Sprawl",
        description: "Allow your order volume to triple without needing to triple administrative data-entry headcount.",
      },
    ],
    useCases: [
      {
        industry: "Regional Wholesale Distribution",
        scenario: "Managing 3 distribution centers with disconnected local databases, causing duplicate orders and mismatched inventory counts.",
        solution: "Implemented a unified cloud ERP with central inventory, regional warehouse transfers, and automated invoice generation.",
        outcome: "Real-time stock visibility across all centers, zero manual inventory reconciliations, and same-day order dispatch.",
      },
      {
        industry: "Contract Precision Manufacturing",
        scenario: "Tracking complex multi-level Bills of Materials (BOMs) across custom customer orders with manual spreadsheet cost calculations.",
        solution: "Configured an ERP manufacturing module with dynamic BOM cost rollups, shop-floor work orders, and raw material purchase triggers.",
        outcome: "Accurate margin visibility on every production run and automated reordering of raw materials before machines go idle.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Process Audit", description: "Mapping your current operational workflows, document handoffs, pain points, and reporting requirements." },
      { step: "02", title: "Architecture Blueprint", description: "Configuring the data schema, selecting necessary modules, and defining customized business rules." },
      { step: "03", title: "Data Migration & Build", description: "Migrating legacy accounting and inventory databases into the ERP with rigorous reconciliation checks." },
      { step: "04", title: "Testing & User Training", description: "Executing simulated transactions with your staff and training accounting, procurement, and warehouse teams." },
      { step: "05", title: "Go-Live & Support", description: "Supervising the live cutover during quiet periods, accompanied by direct on-call technical advisory." },
    ],
    pricingGuidance: {
      model: "Custom Scope & Milestone Implementation",
      description: "ERP pricing is determined by operational complexity, number of functional modules, integration requirements, and historical data volume.",
      keyFactors: [
        "Number of operational departments (Finance, Inventory, Manufacturing, etc.)",
        "Volume and cleanliness of legacy data to migrate",
        "Number of third-party integrations (e-commerce, banks, shipping APIs)",
        "Internal team training and customized workflow depth",
      ],
      startingNote: "Consultative proposals provided after an initial technical process audit.",
    },
    technologies: ["Odoo", "ERPNext", "NetSuite", "PostgreSQL", "Python", "REST/GraphQL APIs", "AWS/GCP Cloud"],
    faqs: [
      {
        question: "How long does a typical ERP implementation take?",
        answer: "A focused mid-market implementation covering Finance, Inventory, and Sales typically takes 8 to 14 weeks. Complex enterprise deployments involving manufacturing, multiple legal entities, and extensive third-party integrations may require 16 to 24 weeks phased over milestones.",
      },
      {
        question: "Can we migrate data from our existing accounting software and Excel sheets?",
        answer: "Yes. Data migration is a central pillar of our service. We extract, sanitize, map, and reconcile customer records, vendor catalogs, opening stock balances, and historical ledger entries to ensure complete continuity.",
      },
      {
        question: "Do we have to pay recurring user license fees?",
        answer: "It depends on the platform chosen. For open-source architectures like ERPNext or Odoo Community, you own the infrastructure with zero per-user software license fees. For commercial platforms like NetSuite or Odoo Enterprise, software license fees apply directly from the vendor.",
      },
      {
        question: "Will our staff receive hands-on training?",
        answer: "Yes. We create customized, role-based operating manuals and conduct live interactive training sessions for your finance, warehouse, procurement, and sales personnel.",
      },
    ],
    relatedResources: [
      { title: "ERP Selection Guide for Growing Businesses", type: "Guide", href: "/resources/ebooks" },
      { title: "How to Prepare Your Inventory Data for Migration", type: "Tutorial", href: "/resources/tutorials" },
      { title: "Wholesale Inventory Management Architecture", type: "Use Case", href: "/resources/use-cases" },
      { title: "ERP Readiness Assessment Tool", type: "Free Tool", href: "/tools/erp-readiness-assessment" },
    ],
    videoDemoId: "erp-overview",
  },
  {
    slug: "website-development",
    title: "Website Development",
    categoryTag: "Digital Presence",
    tagline: "Build a high-performance web presence that conveys authority and converts commercial buyers.",
    heroHeadline: "Modern corporate websites engineered for clarity, speed, and business growth.",
    heroDescription:
      "We design and build fast, responsive, and articulate business websites that communicate your company’s genuine value, establish authority in your market, and turn high-intent visitors into committed commercial clients.",
    overviewText: [
      "Your website is often the first and most critical touchpoint for potential enterprise customers, partners, and talent. A slow, generic, template-driven website signals a lack of polish and damages commercial credibility.",
      "Vipani builds custom corporate websites, editorial flagship platforms, and high-conversion landing pages using modern frontend engineering (Next.js, TypeScript, Tailwind CSS) connected to intuitive, easy-to-manage content systems. We focus on clean typography, accessible performance, technical SEO, and rapid load times.",
    ],
    capabilities: [
      {
        title: "Corporate & Enterprise Flagship Websites",
        description: "Authoritative digital front doors built for established mid-market firms, consultancies, and technology businesses.",
        deliverables: ["Custom UI/UX design", "Accessible semantic markup", "Responsive mobile layouts", "Multi-page information architecture"],
      },
      {
        title: "Headless CMS Integration",
        description: "Empower your marketing and operational teams to edit content, publish articles, and launch pages without engineering bottlenecks.",
        deliverables: ["Sanity, Strapi, or Contentful setup", "Modular content block builders", "Role-based editorial permissions", "Instant preview environments"],
      },
      {
        title: "Website Redesign & Modernization",
        description: "Migrating outdated, slow WordPress or template websites to modern, lightning-fast Jamstack architectures.",
        deliverables: ["Content & SEO URL preservation", "Visual re-platforming", "Database migration", "Core Web Vitals optimization"],
      },
      {
        title: "Technical SEO & Performance Engineering",
        description: "Ensuring maximum visibility on search engines through clean semantic HTML, structured JSON-LD schemas, and sub-second load times.",
        deliverables: ["OpenGraph & Twitter cards", "Structured schema markup", "XML sitemaps & robots configuration", "95+ Lighthouse performance scores"],
      },
      {
        title: "Website Maintenance & Ongoing Support",
        description: "Continuous monitoring, security updates, uptime checks, and monthly feature enhancements.",
        deliverables: ["Uptime monitoring alerts", "Dependency security patches", "Scheduled content updates", "Analytics review reports"],
      },
    ],
    benefits: [
      {
        title: "Sub-Second Load Times",
        description: "Instant page transitions that keep visitors engaged and reduce bounce rates across mobile and desktop connections.",
      },
      {
        title: "Commanding Market Credibility",
        description: "Clean, bespoke design that positions your firm as an established, trustworthy leader in your industry.",
      },
      {
        title: "Zero Content Bottlenecks",
        description: "Intuitive content management interfaces allowing your team to update copy, case studies, and team profiles in minutes.",
      },
      {
        title: "High-Intent Lead Conversion",
        description: "Clear, frictionless call-to-actions and inquiry funnels connected directly to your email and CRM pipelines.",
      },
    ],
    useCases: [
      {
        industry: "Commercial Advisory Firm",
        scenario: "Operating an 8-year-old WordPress website with slow load times, broken mobile menus, and zero inbound organic inquiries.",
        solution: "Engineered a Next.js corporate website with an editorial typography system, case study library, and integrated consultation intake form.",
        outcome: "Load times dropped from 4.8s to 0.7s, mobile engagement doubled, and qualified enterprise inbound leads increased significantly.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Discovery & Structure", description: "Defining target audience personas, sitemap structure, and core conversion goals." },
      { step: "02", title: "Visual Design & Typography", description: "Crafting wireframes and high-fidelity page compositions reflecting your brand identity." },
      { step: "03", title: "Frontend Engineering", description: "Building accessible, responsive components with Next.js, TypeScript, and Tailwind CSS." },
      { step: "04", title: "CMS Wiring & Content Migration", description: "Connecting the content management system and migrating existing blog posts and assets." },
      { step: "05", title: "SEO Audit & Launch", description: "Testing 301 redirects, schema metadata, browser compatibility, and deploying to global CDN edge servers." },
    ],
    pricingGuidance: {
      model: "Structured Packages & Custom Scope",
      description: "We offer both structured project tiers for standard business sites and tailored proposals for large enterprise platforms.",
      keyFactors: [
        "Total number of unique page templates and layouts",
        "Content management system (CMS) integration complexity",
        "Interactive tools, calculators, or custom customer portals",
        "Multilingual or multi-region routing requirements",
      ],
      startingNote: "Starter business packages start from transparent tiers; see our Pricing page for guidance.",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity CMS", "Strapi", "Vercel / AWS", "PostgreSQL"],
    faqs: [
      {
        question: "Can our team update content without contacting a developer?",
        answer: "Absolutely. We integrate intuitive, modern headless CMS platforms (such as Sanity or Strapi) that allow you to edit text, swap images, create blog posts, and publish new case studies through a clean web dashboard.",
      },
      {
        question: "Will our existing Google rankings be protected during a redesign?",
        answer: "Yes. We conduct a comprehensive URL mapping audit and implement strict 301 redirects for all legacy pages to preserve your search equity and organic backlinks.",
      },
      {
        question: "Do you build on WordPress or custom code?",
        answer: "We specialize in modern frontend frameworks like Next.js and TypeScript. This approach produces websites that are faster, vastly more secure, and free from the plugin bloat and vulnerabilities typical of legacy WordPress setups.",
      },
    ],
    relatedResources: [
      { title: "Website Planning & Content Checklist", type: "Guide", href: "/resources/ebooks" },
      { title: "Website Project Cost Estimator", type: "Free Tool", href: "/tools/website-cost-estimator" },
      { title: "Core Web Vitals & Enterprise Site Speed", type: "Article", href: "/resources/blog" },
    ],
    videoDemoId: "web-cms-walkthrough",
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    categoryTag: "Software Engineering",
    tagline: "Software engineered specifically around your workflows, operations, and proprietary logic.",
    heroHeadline: "Custom web applications and internal tools built to solve specific business problems.",
    heroDescription:
      "When commercial software forces your team into unnatural workarounds, we design and build bespoke web applications, customer portals, and internal operational tools tailored to your exact requirements.",
    overviewText: [
      "Every growing business eventually reaches the limits of generic SaaS subscriptions. You find yourself paying for hundreds of features you don’t need while lacking the few critical workflows your operational model actually depends upon.",
      "Vipani builds custom, maintainable web software from the ground up. Whether you need a dispatch coordination console, a specialized B2B customer portal, or a proprietary operational engine, we deliver clean, documented, and fully owned codebases.",
    ],
    capabilities: [
      {
        title: "Internal Business & Operations Tools",
        description: "Streamline daily team coordination with custom software for scheduling, task dispatch, inventory audits, and workflow tracking.",
        deliverables: ["Role-based authorization", "Real-time task boards", "Automated batch processing", "Audit logging & history"],
      },
      {
        title: "B2B Customer & Partner Portals",
        description: "Provide external clients and distributors with self-service dashboards to place orders, check accounts, and access documents.",
        deliverables: ["Secure client authentication", "Order and project status views", "Invoice & statement downloads", "Document sign-off workflows"],
      },
      {
        title: "SaaS & Digital Product Development",
        description: "Turn your domain expertise into a commercial digital software product with subscription billing, multi-tenancy, and scalable APIs.",
        deliverables: ["Multi-tenant database schema", "Stripe subscription billing", "User invitation & team seats", "Admin monitoring consoles"],
      },
      {
        title: "Custom API & Integration Middleware",
        description: "Build reliable bridges that connect disparate legacy databases, cloud platforms, and third-party partner systems.",
        deliverables: ["REST & GraphQL API design", "Webhook event processors", "Queue-based background workers", "Swagger/OpenAPI documentation"],
      },
    ],
    benefits: [
      {
        title: "100% Workflow Alignment",
        description: "Software that adapts to your team's real operational habits—no unnecessary fields, confusing menus, or awkward workarounds.",
      },
      {
        title: "Complete Code Ownership",
        description: "You own the source code, database, and intellectual property. No per-seat subscription price gouging as your team expands.",
      },
      {
        title: "High Performance & Security",
        description: "Built with modern typed languages and relational security models, ensuring fast query execution and strict access control.",
      },
    ],
    useCases: [
      {
        industry: "Commercial Fleet Inspections",
        scenario: "Managing 80 field inspectors across regional client sites using paper checklists and email attachments, creating a 5-day billing delay.",
        solution: "Engineered a touch-friendly web application with offline data caching, photo uploads, automated PDF report generation, and instant client invoice triggers.",
        outcome: "Turnaround time from inspection to invoice dropped from 5 days to 15 minutes, with zero lost paperwork.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Technical Requirements", description: "Documenting data models, user roles, permission matrices, and workflow state machines." },
      { step: "02", title: "Prototype & Architecture", description: "Creating clickable interface wireframes and designing the relational database schema." },
      { step: "03", title: "Iterative Development", description: "Building functionality in two-week milestones with regular hands-on testing by your team." },
      { step: "04", title: "Integration & QA", description: "Conducting automated unit tests, edge-case validation, and security access reviews." },
      { step: "05", title: "Deployment & Maintenance", description: "Deploying to hardened cloud infrastructure with CI/CD pipelines and ongoing SLA support." },
    ],
    pricingGuidance: {
      model: "Milestone-Based Fixed Scope or Time & Materials",
      description: "Custom software is scoped around functional features, user permission tiers, and integration endpoints.",
      keyFactors: [
        "Complexity of business logic and automated calculations",
        "Number of user roles and security permission tiers",
        "Third-party API integrations and data migration scope",
        "Offline caching or real-time communication requirements",
      ],
      startingNote: "Structured milestone estimates provided following a technical scoping session.",
    },
    technologies: ["Node.js", "TypeScript", "React", "Next.js", "Python / FastAPI", "PostgreSQL", "Redis", "Docker / AWS"],
    faqs: [
      {
        question: "Do we own the intellectual property and source code?",
        answer: "Yes, 100%. Upon completion and final payment, full intellectual property and code ownership are assigned directly to your company.",
      },
      {
        question: "How do you ensure the software is maintainable long-term?",
        answer: "We write clean, strictly typed TypeScript code, follow modular architectural conventions, write automated integration tests, and provide comprehensive architectural documentation.",
      },
    ],
    relatedResources: [
      { title: "Custom Software vs. Off-The-Shelf SaaS Guide", type: "Guide", href: "/resources/ebooks" },
      { title: "Software Project Planning Checklist", type: "Tutorial", href: "/resources/tutorials" },
      { title: "Building Operations Portals for Field Teams", type: "Use Case", href: "/resources/use-cases" },
    ],
    videoDemoId: "portal-walkthrough",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    categoryTag: "Commercial Platforms",
    tagline: "High-performance digital commerce platforms for B2B wholesale and direct-to-consumer businesses.",
    heroHeadline: "Digital commerce engines designed for seamless ordering, wholesale volume, and reliable growth.",
    heroDescription:
      "We build robust e-commerce storefronts and B2B ordering portals that handle complex product catalogs, multi-tier pricing, trade credit terms, and automated fulfillment workflows.",
    overviewText: [
      "Modern buyers expect seamless ordering, instant stock checks, and rapid checkouts. For B2B wholesale distributors and manufacturers, digital ordering is no longer optional—it is the primary way trade customers reorder goods.",
      "Vipani builds scalable digital commerce platforms that connect front-end storefronts directly with your warehouse inventory, accounting ledgers, and payment gateways. We eliminate manual order re-entry and create frictionless buying journeys.",
    ],
    capabilities: [
      {
        title: "B2B Wholesale Ordering Portals",
        description: "Tailored for trade accounts featuring contract price tiers, bulk SKU ordering, credit limit enforcement, and Net-30 invoice checkout.",
        deliverables: ["Custom price books by customer tier", "Quick-order SKU matrix entry", "Credit terms & invoice management", "Tax exemption certificate storage"],
      },
      {
        title: "Direct-to-Consumer (D2C) Storefronts",
        description: "Fast, brand-defining e-commerce experiences with intuitive product filtering, rich media, and optimized mobile checkout funnels.",
        deliverables: ["Headless Shopify / Commerce layer", "Sub-second product catalog filtering", "Multi-currency checkout", "Abandoned cart recovery automation"],
      },
      {
        title: "Inventory & Warehouse Integration",
        description: "Real-time stock synchronization ensuring that product availability is verified across distribution warehouses before orders clear.",
        deliverables: ["Multi-warehouse inventory reservation", "Automated packing slip generation", "Live shipping rate calculations", "Barcode picking handoffs"],
      },
      {
        title: "Payment Gateway & Accounting Sync",
        description: "Secure integrations with Stripe, PayPal, Razorpay, Net-terms financing, and automated reconciliation into your general ledger.",
        deliverables: ["PCI-compliant tokenized payments", "Automated sales invoice creation", "Tax calculations (Avalara / TaxJar)", "Refund & credit memo handling"],
      },
    ],
    benefits: [
      {
        title: "Faster Order Placement for Trade Accounts",
        description: "Allow commercial buyers to reorder recurring lists of 50+ SKUs in seconds without waiting for sales rep quotes.",
      },
      {
        title: "Zero Manual Order Re-Entry",
        description: "Orders placed online automatically sync directly to your warehouse picking queue and accounting system.",
      },
      {
        title: "Higher Average Order Value",
        description: "Intelligent volume discount tiers and related SKU cross-selling built directly into the purchasing flow.",
      },
    ],
    useCases: [
      {
        industry: "Industrial Electrical Supply",
        scenario: "Processing hundreds of wholesale orders daily via phone, email, and fax, leading to pricing errors and fulfillment delays.",
        solution: "Built a dedicated B2B wholesale portal with custom contract pricing, live warehouse stock levels, and instant order confirmations.",
        outcome: "65% of repeat trade orders transitioned to the online portal within 90 days, eliminating order entry errors.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Catalog & Pricing Audit", description: "Mapping product SKUs, variant attributes, price books, and customer tier hierarchies." },
      { step: "02", title: "Storefront UX Design", description: "Designing intuitive search, filter, catalog browsing, and frictionless checkout flows." },
      { step: "03", title: "Commerce Architecture", description: "Integrating the commerce engine, payment gateways, and inventory warehouse webhooks." },
      { step: "04", title: "Testing & Trial Runs", description: "Conducting end-to-end test purchases, tax calculations, and warehouse fulfillment validations." },
      { step: "05", title: "Launch & Staff Training", description: "Enabling store administrators and customer service teams to manage orders and returns seamlessly." },
    ],
    pricingGuidance: {
      model: "Project-Based Implementation",
      description: "E-commerce pricing is driven by catalog complexity, ERP integration requirements, and wholesale B2B functionality.",
      keyFactors: [
        "Wholesale B2B features (custom price tiers, Net-30 invoicing, trade accounts)",
        "Volume of SKUs and attribute variations",
        "Direct synchronization with warehouse ERP or 3PL logistics",
        "Custom checkout logic and payment gateway configurations",
      ],
      startingNote: "Consultation and scoping provided based on your commercial ordering model.",
    },
    technologies: ["Shopify Plus", "Next.js Commerce", "MedusaJS", "Stripe", "PostgreSQL", "Algolia / Meilisearch", "REST APIs"],
    faqs: [
      {
        question: "Can different commercial customers see different prices?",
        answer: "Yes. Our B2B commerce architectures support customer-specific price books, tiered volume discounts, and restricted product catalogs based on logged-in account status.",
      },
      {
        question: "Can orders sync directly with our accounting and ERP system?",
        answer: "Yes. Every order, customer record, tax line, and payment status can be configured to synchronize automatically with your central ERP or accounting software.",
      },
    ],
    relatedResources: [
      { title: "B2B Wholesale Ordering Architecture Guide", type: "Guide", href: "/resources/ebooks" },
      { title: "E-commerce Launch & Operations Checklist", type: "Checklist", href: "/tools" },
      { title: "Automating Inventory Reservations in Digital Commerce", type: "Article", href: "/resources/blog" },
    ],
    videoDemoId: "ecommerce-admin-demo",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    categoryTag: "Process Intelligence",
    tagline: "Reduce repetitive manual labor and accelerate operations with practical business automation.",
    heroHeadline: "Practical business automation and AI integrations that solve real operational bottlenecks.",
    heroDescription:
      "We design and deploy robust event-driven automations, document parsing pipelines, and practical machine learning integrations that eliminate manual data re-entry and keep your business running smoothly.",
    overviewText: [
      "Artificial intelligence is often surrounded by exaggerated hype and vague promises. At Vipani, we focus strictly on practical, measurable business automation: eliminating repetitive administrative steps, routing documents accurately, and automating cross-system handoffs.",
      "We connect your software tools, build intelligent data extraction pipelines for invoices and bills of lading, and deploy event triggers that execute without human intervention. The goal is simple: saving your team valuable hours and eliminating manual errors.",
    ],
    capabilities: [
      {
        title: "Cross-Platform Workflow Automation",
        description: "Connect disparate software applications through automated event triggers and webhooks so data transfers reliably without human intervention.",
        deliverables: ["n8n / Make / Custom Python engines", "Error-handling & retry queues", "Bidirectional data sync", "Execution logging & telemetry"],
      },
      {
        title: "Intelligent Document Processing (IDP)",
        description: "Automatically extract structured data from PDF invoices, purchase orders, shipping bills, and receipts into your ERP.",
        deliverables: ["OCR & LLM document parsing", "Line-item data extraction", "Automated validation rules", "Human-in-the-loop review queues"],
      },
      {
        title: "Operational Alerts & Automated Dispatch",
        description: "Trigger instant automated alerts via SMS, WhatsApp, Slack, or email when critical thresholds or order milestones are reached.",
        deliverables: ["Stockout alert triggers", "Overdue invoice reminder cadences", "Urgent ticket escalation bots", "Field team dispatch notifications"],
      },
      {
        title: "Domain-Specific AI Assistants",
        description: "Equip your internal staff or customers with intelligent knowledge assistants trained on your internal documentation and policies.",
        deliverables: ["RAG vector database search", "Internal policy query bots", "Customer support automated triage", "Strict data privacy guardrails"],
      },
    ],
    benefits: [
      {
        title: "Hundreds of Administrative Hours Saved",
        description: "Free your team from tedious copy-paste data entry and manual spreadsheet updating so they can focus on client relationships.",
      },
      {
        title: "Sub-Second Data Synchronization",
        description: "When an order is created or paid, notify warehouse, logistics, and accounting teams immediately without email back-and-forth.",
      },
      {
        title: "Zero Manual Typos in Critical Records",
        description: "Automated document extraction reads serial numbers, tax numbers, and amounts with verified algorithmic validation.",
      },
    ],
    useCases: [
      {
        industry: "Logistics & Freight Forwarding",
        scenario: "Staff manually keyed hundreds of PDF vendor invoices and bills of lading into accounting software each week.",
        solution: "Deployed an automated document parsing pipeline that extracts line items from PDFs, validates amounts against purchase orders, and posts directly to accounting.",
        outcome: "Invoice processing time reduced from 20 minutes to under 30 seconds per document, with full audit trail logging.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Workflow Bottleneck Audit", description: "Identifying high-volume repetitive tasks, manual data handoffs, and error-prone processes." },
      { step: "02", title: "Automation Architecture", description: "Designing event triggers, webhook schemas, exception handling rules, and validation checks." },
      { step: "03", title: "Integration & Sandbox Testing", description: "Building workflow logic and testing with hundreds of historical documents and edge cases." },
      { step: "04", title: "Staged Deployment", description: "Deploying automations with monitoring alerts and human-approval gates before full automation." },
      { step: "05", title: "Continuous Monitoring", description: "Proactive log monitoring to catch third-party API changes and ensure uninterrupted execution." },
    ],
    pricingGuidance: {
      model: "Project Setup + Optional Maintenance Retainer",
      description: "Automation pricing is based on the number of systems integrated, document volume complexity, and workflow branching depth.",
      keyFactors: [
        "Number of connected applications and API endpoints",
        "Document parsing variability (structured vs. unstructured PDFs)",
        "Exception handling and human review interface requirements",
        "Ongoing telemetry, API version maintenance, and error monitoring",
      ],
      startingNote: "Transparent project scoping provided after a workflow review call.",
    },
    technologies: ["Python", "FastAPI", "n8n", "OpenAI / Claude APIs", "LangChain / LlamaIndex", "PostgreSQL", "Docker", "Webhooks"],
    faqs: [
      {
        question: "Is our business data secure when using AI models?",
        answer: "Yes. We strictly use enterprise API endpoints with zero-data-retention agreements. Your confidential business data and documents are never used to train public machine learning models.",
      },
      {
        question: "What happens if a document has handwritten notes or unusual formatting?",
        answer: "We implement confidence threshold scores. When a document passes all validation checks, it processes automatically; if confidence is below threshold, it routes to a simple human review queue for quick one-click confirmation.",
      },
    ],
    relatedResources: [
      { title: "Business Automation Opportunity Calculator", type: "Free Tool", href: "/tools/automation-roi-calculator" },
      { title: "Practical AI for Mid-Market Operations", type: "Guide", href: "/resources/ebooks" },
      { title: "Document Processing Pipeline Architecture", type: "Tutorial", href: "/resources/tutorials" },
    ],
    videoDemoId: "automation-workflow-demo",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    categoryTag: "Infrastructure Engineering",
    tagline: "Resilient cloud infrastructure, automated deployments, and proactive technical reliability.",
    heroHeadline: "Reliable cloud infrastructure and DevOps pipelines engineered for uptime and security.",
    heroDescription:
      "We design, build, and maintain cloud environments on AWS, Google Cloud, and Azure that ensure your web applications, ERP platforms, and databases run with 99.9% reliability, automated backups, and robust security.",
    overviewText: [
      "As your business software becomes central to daily revenue and operations, server crashes, slow query times, and unmonitored security vulnerabilities become severe commercial risks.",
      "Vipani provides cloud infrastructure architecture, containerization, automated CI/CD deployment pipelines, disaster recovery planning, and proactive infrastructure monitoring. We eliminate single points of failure so your team can work with confidence.",
    ],
    capabilities: [
      {
        title: "Cloud Infrastructure Setup & Migration",
        description: "Migrating on-premise servers and legacy hosts to modern, well-architected cloud infrastructure on AWS, Google Cloud, or Azure.",
        deliverables: ["VPC network configuration", "Managed database clusters", "Automated daily snapshot backups", "Cost-optimization analysis"],
      },
      {
        title: "CI/CD & Automated Deployment",
        description: "Deploy updates to production in seconds with zero downtime through automated GitHub Actions and Docker container pipelines.",
        deliverables: ["Automated staging environments", "Zero-downtime blue/green deployments", "Automated test execution gates", "Rollback automation"],
      },
      {
        title: "Security, Compliance & Access Governance",
        description: "Protecting business data with least-privilege IAM policies, encrypted storage volumes, SSL/TLS certificates, and firewall rules.",
        deliverables: ["Encrypted database storage", "Role-based IAM policies", "WAF & DDoS mitigation", "Audit logging & compliance prep"],
      },
      {
        title: "24/7 Monitoring & Incident Response",
        description: "Proactive infrastructure monitoring that detects memory spikes, database slow queries, and service degradation before users notice.",
        deliverables: ["Prometheus & Grafana dashboards", "Automated alert escalations", "Error tracking & root-cause logging", "Disaster recovery failover tests"],
      },
    ],
    benefits: [
      {
        title: "Zero-Downtime Releases",
        description: "Deploy software improvements and new features without interrupting your staff during busy business hours.",
      },
      {
        title: "Peace of Mind with Automated Backups",
        description: "Point-in-time database restoration ensuring your operational history is safe against human error or system failures.",
      },
      {
        title: "Predictable Infrastructure Costs",
        description: "Rightsizing instances and storage to eliminate cloud waste and prevent unexpected monthly billing surprises.",
      },
    ],
    useCases: [
      {
        industry: "Commercial SaaS Provider",
        scenario: "Software was hosted on a single fragile virtual server with manual FTP deployments, resulting in 2-hour downtime during updates.",
        solution: "Re-architected the application into Docker containers orchestrated on AWS with automated CI/CD pipelines and managed PostgreSQL.",
        outcome: "Deployments achieved zero downtime, database queries accelerated by 4x, and automated multi-region backups were established.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Infrastructure Audit", description: "Evaluating server loads, security configurations, database bottlenecks, and monthly cloud spend." },
      { step: "02", title: "Cloud Architecture Design", description: "Designing isolated VPC networks, container clusters, redundancy failovers, and backup schedules." },
      { step: "03", title: "Terraform / IaC Provisioning", description: "Provisioning reproducible infrastructure using modern Infrastructure-as-Code standards." },
      { step: "04", title: "Data Migration & Testing", description: "Migrating databases with zero data loss and executing rigorous failover simulation tests." },
      { step: "05", title: "Handover & Telemetry", description: "Establishing real-time monitoring alerts and training internal administrators on deployment flows." },
    ],
    pricingGuidance: {
      model: "Implementation Project + Monthly Infrastructure Support",
      description: "Cloud engineering is quoted based on infrastructure complexity, number of environments, and required support response SLAs.",
      keyFactors: [
        "Number of servers, databases, and microservices to migrate",
        "High-availability and multi-region redundancy requirements",
        "Regulatory compliance frameworks (HIPAA, SOC2, ISO27001)",
        "Desired SLA response times for ongoing infrastructure support",
      ],
      startingNote: "Infrastructure audit and roadmap provided upon review of current environment.",
    },
    technologies: ["AWS", "Google Cloud", "Microsoft Azure", "Docker", "Kubernetes", "PostgreSQL", "Terraform", "GitHub Actions"],
    faqs: [
      {
        question: "Can you help lower our monthly AWS or cloud bill?",
        answer: "Yes. Our cloud audits typically identify significant cost savings by right-sizing overprovisioned instances, converting workloads to reserved or spot tiers, and eliminating orphaned storage volumes.",
      },
      {
        question: "What happens if a database fails?",
        answer: "We configure managed database clusters with automated multi-zone replication. If an instance experiences hardware failure, traffic fails over automatically to the standby replica with zero data loss.",
      },
    ],
    relatedResources: [
      { title: "Cloud Cost Optimization Worksheet", type: "Guide", href: "/resources/ebooks" },
      { title: "Zero-Downtime Deployment Architecture", type: "Tutorial", href: "/resources/tutorials" },
      { title: "Disaster Recovery Planning for Mid-Market Firms", type: "Article", href: "/resources/blog" },
    ],
    videoDemoId: "devops-pipeline-walkthrough",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    categoryTag: "Product Design",
    tagline: "User-centered interface design that turns complex business workflows into intuitive software.",
    heroHeadline: "Thoughtful UI/UX design that makes enterprise software simple, intuitive, and productive.",
    heroDescription:
      "We design clean, accessible, and human-friendly user interfaces for complex B2B applications, internal operations tools, and customer portals—ensuring software gets adopted and enjoyed, not abandoned.",
    overviewText: [
      "Most enterprise and business software is notoriously frustrating to use: overcrowded screens, confusing navigation, dozens of redundant clicks, and poor visual hierarchy. This friction slows down teams and leads to expensive user errors.",
      "Vipani brings product design craftsmanship to business technology. We interview your end users, analyze real-world workflows, and design clean, accessible design systems that make complex tasks straightforward.",
    ],
    capabilities: [
      {
        title: "User Workflow Research & Journey Mapping",
        description: "Spending time with your staff to map every click, document handoff, and cognitive friction point in their daily routine.",
        deliverables: ["User interview synthesis", "Workflow journey maps", "Information architecture diagrams", "Persona task matrices"],
      },
      {
        title: "Wireframing & Clickable Prototypes",
        description: "Developing rapid interactive prototypes in Figma so stakeholders can test and refine workflows before writing code.",
        deliverables: ["Low-fidelity wireframes", "Interactive Figma prototypes", "Usability testing validation", "Stakeholder review walkthroughs"],
      },
      {
        title: "Design Systems & Component Libraries",
        description: "Building scalable, accessible design systems with standardized color tokens, typography scales, inputs, and tables.",
        deliverables: ["Figma token libraries", "Accessible color contrast schemas", "Component variant documentation", "Tailwind CSS token mapping"],
      },
      {
        title: "Interface Modernization for Legacy Systems",
        description: "Re-imagining clunky desktop ERP screens and outdated web forms into clean, modern, and responsive interfaces.",
        deliverables: ["Legacy screen re-architectures", "Form field consolidation", "Mobile and tablet optimizations", "Keyboard shortcut workflows"],
      },
    ],
    benefits: [
      {
        title: "High Software Adoption Rates",
        description: "When software is intuitive and comfortable to use, staff embrace it willingly rather than reverting to spreadsheets.",
      },
      {
        title: "Dramatically Reduced Onboarding Time",
        description: "New hires can learn to navigate your operational consoles and portals in hours instead of weeks.",
      },
      {
        title: "Fewer Costly Operational Mistakes",
        description: "Clear visual hierarchy, confirmation dialogs, and clean form validation prevent accidental double-billing or wrong shipments.",
      },
    ],
    useCases: [
      {
        industry: "Medical Equipment Logistics",
        scenario: "Warehouse technicians struggled to input serial numbers and calibration logs using a 15-year-old cluttered terminal interface.",
        solution: "Redesigned the entire workflow into a clean, touch-friendly tablet interface with high-contrast text and automated barcode scanning inputs.",
        outcome: "Data entry errors dropped by 80% and average task completion time dropped from 8 minutes to 90 seconds.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "User Context & Audit", description: "Interviewing real users and auditing existing interfaces to identify core friction points." },
      { step: "02", title: "Wireframes & Information Flow", description: "Structuring screens, navigation logic, and task workflows for maximum speed." },
      { step: "03", title: "High-Fidelity UI Design", description: "Applying refined visual craftsmanship, typography, component states, and accessibility standards." },
      { step: "04", title: "Interactive Prototype Testing", description: "Validating the clickable prototype with your team to collect feedback and refine edge cases." },
      { step: "05", title: "Engineering Handoff", description: "Providing developers with pixel-perfect Figma specs, responsive guidelines, and Tailwind tokens." },
    ],
    pricingGuidance: {
      model: "Milestone-Based Design Engagements",
      description: "UI/UX design is scoped based on the number of unique screens, complexity of data tables/forms, and depth of user research required.",
      keyFactors: [
        "Total number of complex screens and modal states",
        "Depth of end-user workflow research and observational testing",
        "Design system creation vs. using existing brand assets",
        "Interactive prototyping requirements for stakeholder alignment",
      ],
      startingNote: "Structured design sprint options available for focused prototypes and audits.",
    },
    technologies: ["Figma", "Tailwind CSS", "Design Tokens", "WCAG 2.1 AA Accessibility", "UserTesting", "Interactive Prototyping"],
    faqs: [
      {
        question: "Do you supply design files that developers can directly build from?",
        answer: "Yes. We deliver fully organized, auto-layout Figma component libraries with complete token naming conventions, responsive breakpoints, and interaction states that map directly to Tailwind CSS code.",
      },
      {
        question: "Can you redesign an existing software product without rebuilding the backend?",
        answer: "Yes. We frequently redesign the frontend presentation layer and user experience while preserving the existing database and API business logic underneath.",
      },
    ],
    relatedResources: [
      { title: "Enterprise Software Usability Checklist", type: "Guide", href: "/resources/ebooks" },
      { title: "Designing Accessible B2B Data Tables", type: "Tutorial", href: "/resources/tutorials" },
      { title: "Design Systems for Growing Engineering Teams", type: "Article", href: "/resources/blog" },
    ],
    videoDemoId: "ui-ux-design-walkthrough",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting & Support",
    categoryTag: "Strategic Advisory",
    tagline: "Pragmatic technology strategy, architecture planning, and proactive technical support.",
    heroHeadline: "Strategic technology consulting and dependable support for growing businesses.",
    heroDescription:
      "We serve as your trusted technology partner, helping business leadership make sound architectural decisions, avoid costly vendor lock-in, and maintain reliable technical systems that support long-term growth.",
    overviewText: [
      "Navigating software vendors, hardware requirements, cloud platforms, and cybersecurity risks can overwhelm business leaders who need to focus on running their company. Without unbiased technical advisory, businesses waste capital on tools they never use.",
      "Vipani provides objective, vendor-neutral technology consulting and ongoing SLA support. We evaluate your current systems, build multi-year technology roadmaps, manage vendor accountability, and ensure your daily operations run without interruption.",
    ],
    capabilities: [
      {
        title: "Technology Roadmap & Architecture Planning",
        description: "Aligning your software investments directly with your multi-year business growth goals, margins, and operational capacity.",
        deliverables: ["Current state architecture audit", "Technology debt remediation plan", "Multi-year phased IT roadmap", "Budget & software license forecast"],
      },
      {
        title: "Vendor Evaluation & Contract Scrutiny",
        description: "Evaluating third-party software vendors, RFPs, and contract terms to prevent predatory licensing and vendor lock-in.",
        deliverables: ["Vendor capability scorecards", "Technical feasibility reviews", "Service Level Agreement (SLA) reviews", "Exit strategy planning"],
      },
      {
        title: "Cybersecurity & Business Continuity Planning",
        description: "Assessing data security risks, establishing backup redundancy, and formalizing incident recovery plans.",
        deliverables: ["Data access vulnerability audit", "Disaster recovery playbook", "Employee security policy templates", "Access control & 2FA rollout"],
      },
      {
        title: "Dedicated Technical Support & Maintenance",
        description: "Ongoing retainers providing your operational team with direct access to senior engineers for troubleshooting and improvements.",
        deliverables: ["Guaranteed response time SLAs", "Proactive system health reviews", "Quarterly technology reviews", "Dedicated engineering contact"],
      },
    ],
    benefits: [
      {
        title: "Unbiased, Vendor-Neutral Counsel",
        description: "We don't sell bloated proprietary software licenses. Our recommendations are based solely on what serves your business best.",
      },
      {
        title: "Prevention of Costly Technology Mistakes",
        description: "Avoid six-figure software purchases that get abandoned after 6 months due to poor workflow fit or hidden limitations.",
      },
      {
        title: "Single Accountable Point of Contact",
        description: "No more finger-pointing between hosting providers, software vendors, and developers when an issue arises.",
      },
    ],
    useCases: [
      {
        industry: "Multi-Location Retailer",
        scenario: "Leadership was being pitched an expensive $350k proprietary legacy ERP that would have locked them into a 5-year contract with steep custom change fees.",
        solution: "Vipani conducted a technical requirements audit, identified that 80% of their needs were met by an open ERP with tailored API connectors, saving over $220k.",
        outcome: "Avoided predatory vendor lock-in, launched on schedule, and retained full control over their technical destiny.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Operational Assessment", description: "Reviewing existing software subscriptions, hardware dependencies, workflows, and IT costs." },
      { step: "02", title: "Gap Analysis & Risk Matrix", description: "Identifying security vulnerabilities, single points of technical failure, and system redundancies." },
      { step: "03", title: "Strategic Roadmap", description: "Presenting a clear, prioritized action plan categorized by immediate wins and long-term modernization." },
      { step: "04", title: "Execution & Oversight", description: "Providing hands-on engineering or supervising third-party vendors during implementation." },
      { step: "05", title: "Ongoing Advisory", description: "Regular strategy check-ins and on-call technical advisory as your business expands." },
    ],
    pricingGuidance: {
      model: "Advisory Sprint or Ongoing Monthly Retainer",
      description: "Engagements range from focused 2-week architectural audits to ongoing monthly fractional technical advisory retainers.",
      keyFactors: [
        "Scope of technology systems under review",
        "Level of vendor management and procurement oversight required",
        "Frequency of executive advisory sessions",
        "SLA response times for on-call technical support",
      ],
      startingNote: "Initial discovery session available to evaluate technical priorities.",
    },
    technologies: ["Enterprise Architecture", "Cloud Security", "Disaster Recovery", "Vendor Management", "Compliance Standards", "ITIL Framework"],
    faqs: [
      {
        question: "How does IT consulting differ from traditional managed services?",
        answer: "Traditional MSPs typically focus on managing office laptops, printers, and email resets. Vipani focuses on high-level business technology architecture: ERP implementations, custom software, database integrity, process automation, and strategic systems integration.",
      },
      {
        question: "Can you work alongside our existing internal IT team?",
        answer: "Yes. We frequently partner with internal IT managers to provide specialized engineering expertise for complex projects, ERP rollouts, and cloud migrations.",
      },
    ],
    relatedResources: [
      { title: "Technology Architecture Audit Checklist", type: "Guide", href: "/resources/ebooks" },
      { title: "How to Avoid Vendor Lock-in in Enterprise Software", type: "Article", href: "/resources/blog" },
      { title: "Support Packages & Response SLAs", type: "Overview", href: "/support" },
    ],
    videoDemoId: "it-consulting-overview",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads Management",
    categoryTag: "Performance Marketing",
    tagline: "Facebook and Instagram campaigns built around leads, sales, and measurable return on ad spend.",
    heroHeadline: "Turn Facebook and Instagram ads into a predictable source of customers.",
    heroDescription:
      "We plan, build, run, and optimize Meta advertising campaigns across Facebook, Instagram, Messenger, and the Audience Network, with server-side tracking and reporting tied to real business outcomes rather than vanity metrics.",
    overviewText: [
      "Many businesses boost a few posts, see likes and reach climb, and still cannot say how many customers their ad budget actually produced. Broken pixel tracking, untested creatives, and audiences that are too broad or too narrow quietly waste spend every day.",
      "Vipani manages Meta Ads end to end: account and Business Manager setup, Pixel and Conversions API tracking, audience strategy, creative testing, budget pacing, and clear weekly reporting. Because we also build websites, landing pages, and CRM integrations, every campaign is connected to the systems where leads and orders are actually recorded.",
    ],
    capabilities: [
      {
        title: "Account Setup & Conversion Tracking",
        description: "A clean Business Manager structure with accurate Pixel and Conversions API (CAPI) events, so Meta's algorithm optimizes for real leads and purchases.",
        deliverables: ["Business Manager & ad account audit", "Meta Pixel + Conversions API setup", "Domain verification & event prioritization", "UTM and attribution conventions"],
      },
      {
        title: "Campaign Strategy & Audience Planning",
        description: "Full-funnel campaign architecture covering prospecting, retargeting, and retention, matched to your margins and sales cycle.",
        deliverables: ["Funnel & objective mapping", "Custom and lookalike audiences", "Advantage+ campaign configuration", "Budget allocation plan"],
      },
      {
        title: "Creative Production & Testing",
        description: "Scroll-stopping static, carousel, Reels, and Stories creatives with structured A/B testing of hooks, offers, and formats.",
        deliverables: ["Ad copy & headline variants", "Static, carousel & video creatives", "Structured creative test matrix", "Winning-creative refresh cycle"],
      },
      {
        title: "Lead Generation & CRM Integration",
        description: "Instant Forms, Click-to-WhatsApp, and landing-page funnels with leads delivered straight into your CRM or inbox for fast follow-up.",
        deliverables: ["Instant Form & WhatsApp lead flows", "High-converting landing pages", "CRM / Google Sheets lead sync", "Lead quality feedback loop"],
      },
      {
        title: "Optimization & Transparent Reporting",
        description: "Ongoing bid, budget, and audience optimization with a reporting dashboard that shows cost per lead, cost per acquisition, and ROAS.",
        deliverables: ["Weekly optimization cycles", "Live performance dashboard", "Monthly strategy review", "Scaling & budget recommendations"],
      },
    ],
    benefits: [
      {
        title: "Spend Tied to Real Outcomes",
        description: "Accurate server-side tracking means you can see which campaigns produce leads and sales, not just impressions and clicks.",
      },
      {
        title: "Faster Learning, Less Wasted Budget",
        description: "Structured creative and audience testing finds what works quickly and shuts down what doesn't before it drains the budget.",
      },
      {
        title: "Ads, Website, and CRM Under One Team",
        description: "No finger-pointing between an ad agency and a web developer — landing pages, tracking, and lead routing are handled together.",
      },
    ],
    useCases: [
      {
        industry: "Local Services & Clinics",
        scenario: "Appointment enquiries depend on word of mouth and the calendar has unpredictable gaps.",
        solution: "Location-targeted lead campaigns with Instant Forms and Click-to-WhatsApp ads, with leads routed straight to the front desk.",
        outcome: "A steady, trackable flow of appointment enquiries with a clear cost per booking.",
      },
      {
        industry: "E-commerce & D2C Brands",
        scenario: "Ads drive traffic, but purchase tracking is unreliable and it is unclear which products and creatives actually sell.",
        solution: "Conversions API setup, catalog-based Advantage+ shopping campaigns, and dynamic retargeting of product viewers and cart abandoners.",
        outcome: "Reliable ROAS reporting and budget that shifts automatically toward the best-selling products.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Audit & Goal Setting", description: "Reviewing your ad account, tracking, website, and past results, then agreeing on target cost per lead or ROAS." },
      { step: "02", title: "Tracking & Funnel Setup", description: "Installing Pixel and Conversions API, building landing pages or lead forms, and connecting lead delivery." },
      { step: "03", title: "Creative & Campaign Launch", description: "Producing the first creative batch and launching structured prospecting and retargeting campaigns." },
      { step: "04", title: "Test & Optimize", description: "Weekly testing of creatives, audiences, and offers, cutting losers and scaling winners." },
      { step: "05", title: "Report & Scale", description: "Monthly performance reviews and a plan for scaling budget profitably." },
    ],
    pricingGuidance: {
      model: "One-Time Setup + Monthly Management Retainer",
      description: "A one-time setup covers tracking, account structure, and the first creative batch; ongoing management is a monthly retainer. Ad spend is paid directly to Meta and stays in your own ad account.",
      keyFactors: [
        "Monthly ad spend and number of active campaigns",
        "Number of creatives produced per month (static vs. video)",
        "Landing page or funnel development required",
        "CRM, WhatsApp, or e-commerce integrations needed",
      ],
      startingNote: "Free ad account and tracking audit available before any commitment.",
    },
    technologies: ["Meta Ads Manager", "Meta Business Suite", "Meta Pixel", "Conversions API", "Advantage+ Campaigns", "WhatsApp Business", "Google Tag Manager", "Looker Studio"],
    faqs: [
      {
        question: "Who owns the ad account and the data?",
        answer: "You do. Campaigns run inside your own Business Manager and ad account, and your payment method is billed directly by Meta. We work with partner access, so you keep full ownership if you ever change agencies.",
      },
      {
        question: "What budget do I need to start?",
        answer: "It depends on your market and goal, but you need enough daily spend for Meta's algorithm to learn — typically a budget that can generate dozens of conversions per month. We recommend a figure during the free audit.",
      },
      {
        question: "How soon will I see results?",
        answer: "Campaigns usually go through a one-to-two-week learning phase. Most businesses get a clear read on cost per lead or ROAS within the first 30 to 45 days, after which we focus on scaling what works.",
      },
      {
        question: "Do you create the ad creatives as well?",
        answer: "Yes. Copywriting and static, carousel, and short video creatives are included in management plans, and we refresh them regularly to avoid ad fatigue.",
      },
    ],
    relatedResources: [
      { title: "Automation ROI Calculator", type: "Tool", href: "/tools/automation-roi-calculator" },
      { title: "Website Cost Estimator for Landing Pages", type: "Tool", href: "/tools/website-cost-estimator" },
      { title: "Practical Technology Articles", type: "Article", href: "/resources/blog" },
    ],
  },
  {
    slug: "affiliate-marketing",
    title: "Affiliate Marketing",
    categoryTag: "Partner Growth",
    tagline: "Launch and scale a commission-based partner program that only pays for real sales.",
    heroHeadline: "Grow sales through partners you pay only when they deliver results.",
    heroDescription:
      "We design, build, and manage affiliate and referral programs — from commission structure and tracking platforms to partner recruitment, fraud checks, and payouts — so publishers, creators, and customers can sell for you on a performance basis.",
    overviewText: [
      "Affiliate marketing lets bloggers, coupon and comparison sites, YouTubers, Instagram creators, and even happy customers promote your products in exchange for a commission on each sale or lead. Done well, it is one of the most cost-efficient acquisition channels because you pay only for results.",
      "Done badly, it leaks money through broken tracking, unclear terms, low-quality partners, and fraudulent conversions. Vipani sets up the full program: commission strategy, tracking and attribution, partner onboarding and creatives, fraud monitoring, and automated payouts — integrated with your website, store, or ERP.",
    ],
    capabilities: [
      {
        title: "Program Strategy & Commission Design",
        description: "Commission models that protect your margins: percentage or fixed per sale, per lead, tiered rewards, and recurring commissions for subscriptions.",
        deliverables: ["Margin & payout modelling", "Commission tier structure", "Program terms & policies", "Cookie window & attribution rules"],
      },
      {
        title: "Tracking Platform Setup & Integration",
        description: "Accurate click and conversion tracking on your own website or store, using a ready platform or a custom-built partner portal.",
        deliverables: ["Affiliate platform selection & setup", "Server-side conversion tracking", "Unique links & coupon-code attribution", "Store / ERP order integration"],
      },
      {
        title: "Partner Recruitment & Onboarding",
        description: "Finding and onboarding relevant publishers, creators, and influencers, and turning loyal customers into referrers.",
        deliverables: ["Partner prospect lists", "Outreach & recruitment campaigns", "Partner onboarding kit", "Customer referral program"],
      },
      {
        title: "Creative Assets & Partner Enablement",
        description: "Everything partners need to promote you well — banners, product feeds, copy, and regular offers.",
        deliverables: ["Banner & social creative packs", "Product data feeds", "Promotional calendars", "Partner newsletters"],
      },
      {
        title: "Fraud Monitoring, Payouts & Reporting",
        description: "Validating conversions against real orders and returns, automating payouts, and reporting partner-level performance.",
        deliverables: ["Conversion validation rules", "Return & cancellation reversals", "Automated payout workflows", "Partner performance dashboard"],
      },
    ],
    benefits: [
      {
        title: "Pay Only for Results",
        description: "Commissions are paid on validated sales or leads, so your marketing cost scales with revenue instead of running ahead of it.",
      },
      {
        title: "Reach Audiences You Don't Own",
        description: "Partners bring trusted audiences in niches, regions, and platforms that are expensive or slow to reach with paid ads alone.",
      },
      {
        title: "Built on Accurate Tracking",
        description: "Server-side tracking and order validation keep attribution honest and stop payouts for cancelled, returned, or fraudulent orders.",
      },
    ],
    useCases: [
      {
        industry: "Online Stores & D2C Brands",
        scenario: "Growth relies almost entirely on paid ads, and customer acquisition costs keep rising.",
        solution: "An affiliate program with creators, coupon sites, and comparison blogs, using tracked links and creator-specific coupon codes.",
        outcome: "A second, performance-based acquisition channel where commission is paid only on validated orders.",
      },
      {
        industry: "SaaS & Subscription Businesses",
        scenario: "Happy customers recommend the product informally, but there is no way to track or reward referrals.",
        solution: "A referral and partner portal with recurring commissions, integrated with billing so payouts follow active subscriptions.",
        outcome: "Word-of-mouth turned into a measurable, rewarded growth channel.",
      },
    ],
    deliveryProcess: [
      { step: "01", title: "Program Design", description: "Defining goals, commission structure, eligible products, terms, and attribution rules based on your margins." },
      { step: "02", title: "Platform & Tracking Setup", description: "Configuring the affiliate platform or custom portal and integrating tracking with your site, store, or ERP." },
      { step: "03", title: "Partner Recruitment", description: "Recruiting and onboarding the first set of partners with links, codes, and creative kits." },
      { step: "04", title: "Launch & Monitor", description: "Going live, validating conversions, and monitoring for fraud and policy violations." },
      { step: "05", title: "Optimize & Scale", description: "Rewarding top performers, adjusting commissions, and continuously expanding the partner base." },
    ],
    pricingGuidance: {
      model: "Program Setup + Monthly Program Management",
      description: "A one-time setup covers program design, tracking, and platform integration; ongoing partner recruitment and management is a monthly retainer. Partner commissions are paid separately based on actual results.",
      keyFactors: [
        "Off-the-shelf affiliate platform vs. custom partner portal",
        "Integration with your store, billing system, or ERP",
        "Number of partners to recruit and manage",
        "Creative and promotional support required",
      ],
      startingNote: "Free program planning session to model commissions against your margins.",
    },
    technologies: ["Affiliate Tracking Platforms", "Server-Side Tracking", "Coupon & Link Attribution", "Shopify / WooCommerce", "Payment & Payout APIs", "Custom Partner Portals", "Google Tag Manager"],
    faqs: [
      {
        question: "What kind of businesses benefit from affiliate marketing?",
        answer: "Any business that sells online with a clear margin per sale or value per lead — e-commerce stores, D2C brands, SaaS products, online courses, travel, and financial or insurance lead generation are common examples.",
      },
      {
        question: "How are affiliates paid?",
        answer: "Usually a percentage of the sale or a fixed amount per sale or lead, paid out monthly after the return or cancellation window closes. Payouts can be automated through the affiliate platform or your payment provider.",
      },
      {
        question: "How do you prevent fake or fraudulent conversions?",
        answer: "Conversions are validated against real orders in your store or ERP, with rules for returns, cancellations, duplicate orders, self-referrals, and suspicious traffic patterns before any commission is approved.",
      },
      {
        question: "Can you run a referral program for our existing customers too?",
        answer: "Yes. Customer referral programs use the same tracking and payout foundation, with rewards such as discounts, store credit, or cash for each successful referral.",
      },
    ],
    relatedResources: [
      { title: "Partner Program at Vipani", type: "Overview", href: "/partners" },
      { title: "E-commerce Development", type: "Service", href: "/services/ecommerce-development" },
      { title: "Practical Technology Articles", type: "Article", href: "/resources/blog" },
    ],
  },
];
