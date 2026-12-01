export interface WebsitePackage {
  id: string;
  name: string;
  tagline: string;
  startingPrice: string;
  idealFor: string;
  timeline: string;
  features: string[];
  notIncluded?: string[];
  ctaText: string;
  popular?: boolean;
}

export interface PricingFactor {
  title: string;
  description: string;
  impact: string;
}

export interface ServicePricingModel {
  serviceId: string;
  serviceName: string;
  approach: string;
  summary: string;
  pricingFactors: PricingFactor[];
  sampleRangesOrTiers?: {
    tier: string;
    description: string;
    scope: string;
  }[];
}

export const websitePackages: WebsitePackage[] = [
  {
    id: "starter",
    name: "Starter Business Website",
    tagline: "A clean, modern web presence for growing companies establishing market credibility.",
    startingPrice: "Starting from $3,500",
    idealFor: "Professional service firms, boutique agencies, and growing startups needing an articulate digital front door.",
    timeline: "3 to 4 weeks",
    features: [
      "Up to 5 custom-designed page layouts",
      "Next.js & TypeScript modern architecture",
      "Mobile-first responsive design",
      "Semantic HTML & technical SEO foundations",
      "Contact form with email notification delivery",
      "Headless CMS for easy text & image updates",
      "Fast global CDN edge deployment",
      "Standard 30-day post-launch support",
    ],
    ctaText: "Inquire About Starter",
  },
  {
    id: "business",
    name: "Corporate & Flagship Website",
    tagline: "A comprehensive digital flagship built to convey market authority and convert enterprise buyers.",
    startingPrice: "Starting from $7,500",
    idealFor: "Established mid-market companies, manufacturers, logistics providers, and B2B firms.",
    timeline: "5 to 8 weeks",
    popular: true,
    features: [
      "Up to 12 custom-designed page layouts",
      "Comprehensive information architecture & content modeling",
      "Headless CMS integration (Sanity or Strapi)",
      "Interactive case study & resource filtering libraries",
      "Multi-step lead inquiry & consultation funnels",
      "Full 301 redirect mapping & SEO equity preservation",
      "Lighthouse 95+ performance optimization",
      "CRM & email marketing API webhook integration",
      "60-day post-launch priority support & staff training",
    ],
    ctaText: "Inquire About Corporate",
  },
  {
    id: "advanced",
    name: "Advanced Digital Platform",
    tagline: "Custom web applications, customer portals, or multi-region enterprise platforms.",
    startingPrice: "Custom Proposal",
    idealFor: "Enterprises requiring authenticated client portals, complex interactive calculators, or custom web software.",
    timeline: "8 to 14 weeks",
    features: [
      "Unlimited custom page templates and authenticated portals",
      "Customer account authentication & role-based permissions",
      "Custom interactive tools (cost estimators, calculators)",
      "Direct ERP, CRM, and internal database integrations",
      "Multilingual and multi-region localization support",
      "Enterprise security audit & compliance review",
      "Custom analytics, event tracking & conversion reporting",
      "Dedicated senior engineering team & ongoing SLA retainer",
    ],
    ctaText: "Request Custom Proposal",
  },
];

export const customServicePricingModels: ServicePricingModel[] = [
  {
    serviceId: "erp-solutions",
    serviceName: "ERP Implementation & Consulting",
    approach: "Phased Milestone Implementation",
    summary:
      "ERP systems cannot be packaged into generic pricing tiers because business workflows, historical data volumes, and departmental complexities vary drastically. We provide transparent, fixed-scope proposals broken into deliverables.",
    pricingFactors: [
      {
        title: "Functional Scope",
        description: "Number of operational modules (Finance, Inventory, Manufacturing, Procurement, HR, CRM).",
        impact: "Directly determines configuration time and data schemas.",
      },
      {
        title: "Legacy Data Migration",
        description: "Cleanliness, format, and volume of historical accounting records and warehouse inventories.",
        impact: "Data sanitization and audit reconciliation require precision engineering.",
      },
      {
        title: "Third-Party Integrations",
        description: "Number of external APIs to connect (banks, eCommerce stores, courier APIs, legacy databases).",
        impact: "Custom webhook connectors and automated synchronization rules.",
      },
      {
        title: "Custom Business Logic",
        description: "Unique approval hierarchies, custom document formats, and industry-specific compliance rules.",
        impact: "Custom Python/database extension development.",
      },
    ],
    sampleRangesOrTiers: [
      {
        tier: "Focused Core (Phase 1)",
        description: "Ideal for growing businesses migrating off spreadsheets to unify Finance, Invoicing, and Basic Inventory.",
        scope: "8-10 weeks · Core ledger, bank feeds, inventory setup, staff training.",
      },
      {
        tier: "Comprehensive Enterprise",
        description: "Full-scale deployment across Multi-Warehouse Inventory, Procurement, Manufacturing BOM, and CRM.",
        scope: "12-20 weeks · Multi-entity accounting, automated approvals, API integrations.",
      },
      {
        tier: "Ongoing Optimization & SLA Support",
        description: "Continuous monthly engineering support, new module rollouts, and direct technical advisory.",
        scope: "Monthly retainer based on reserved engineering hours.",
      },
    ],
  },
  {
    serviceId: "custom-software",
    serviceName: "Custom Software & Internal Tools",
    approach: "Milestone-Based Fixed Scope or Time & Materials",
    summary:
      "Bespoke software is quoted strictly based on detailed technical specification: user roles, relational database complexity, and external system integrations.",
    pricingFactors: [
      {
        title: "User Roles & Permissions",
        description: "Public users, authenticated clients, staff operators, and executive administrators.",
        impact: "Requires fine-grained authorization policies and distinct view interfaces.",
      },
      {
        title: "Relational Architecture",
        description: "Depth of data models, automated calculations, and complex relational state machines.",
        impact: "Drives backend engineering, caching layers, and database optimization.",
      },
      {
        title: "Offline & Real-Time Requirements",
        description: "Mobile offline data synchronization or real-time websocket status boards.",
        impact: "Requires advanced local caching, conflict resolution, and background workers.",
      },
    ],
  },
  {
    serviceId: "ai-automation",
    serviceName: "Workflow Automation & Practical AI",
    approach: "Fixed Implementation + Telemetry Retainer",
    summary:
      "Automations are priced per workflow pipeline, taking into account connected API schemas, document extraction complexity, and error-handling requirements.",
    pricingFactors: [
      {
        title: "Document Complexity",
        description: "Processing standardized invoices vs. varying multi-page unstructured freight documents.",
        impact: "Influences prompt engineering, OCR parsing logic, and human-in-the-loop validation.",
      },
      {
        title: "API Endpoint Health",
        description: "Connecting modern REST APIs vs. legacy software lacking native webhooks.",
        impact: "Custom polling connectors and database triggers may be required.",
      },
    ],
  },
];
