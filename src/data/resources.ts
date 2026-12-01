export interface ResourceBase {
  id: string;
  title: string;
  slug: string;
  type:
    | "doc"
    | "dev-doc"
    | "blog"
    | "tutorial"
    | "faq"
    | "ebook"
    | "use-case"
    | "video"
    | "short-video"
    | "training"
    | "webinar"
    | "podcast"
    | "glossary"
    | "release-note";
  category: string;
  summary: string;
  publishedAt?: string;
  readTimeOrDuration?: string;
  href: string;
}

export interface DocArticle extends ResourceBase {
  type: "doc" | "dev-doc";
  audience: "User" | "Admin" | "Developer";
  sections: {
    heading: string;
    content: string;
    codeSnippet?: string;
  }[];
}

export interface BlogPost extends ResourceBase {
  type: "blog";
  author: {
    name: string;
    role: string;
  };
  contentParagraphs: string[];
  keyTakeaways: string[];
}

export interface TutorialItem extends ResourceBase {
  type: "tutorial";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  steps: {
    stepNumber: string;
    title: string;
    details: string;
    codeOrConfig?: string;
  }[];
}

export interface FAQItem {
  id: string;
  category: "ERP" | "Websites" | "Software" | "E-commerce" | "Automation" | "IT Support" | "Pricing" | "Project Process";
  question: string;
  answer: string;
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
  businessApplication: string;
}

export interface EBookGuide extends ResourceBase {
  type: "ebook";
  targetAudience: string;
  tableOfContents: string[];
  status: "Available" | "Coming Soon";
}

export interface WebinarItem extends ResourceBase {
  type: "webinar";
  status: "Upcoming" | "Recorded";
  speaker: string;
  recordingAvailable: boolean;
}

export interface PodcastItem extends ResourceBase {
  type: "podcast";
  episodeNumber: number;
  duration: string;
  topicsDiscussed: string[];
}

export interface ReleaseNoteItem {
  version: string;
  releaseDate: string;
  summary: string;
  highlights: string[];
  improvements: string[];
  fixes: string[];
}

// ----------------------------------------------------------------------
// DATA COLLECTIONS
// ----------------------------------------------------------------------

export const faqList: FAQItem[] = [
  {
    id: "erp-01",
    category: "ERP",
    question: "How do we know if our company is ready for an ERP implementation?",
    answer:
      "A business is typically ready for an ERP when multiple departments maintain conflicting spreadsheets, stockouts occur because sales lacks warehouse visibility, or closing monthly financial statements takes longer than 10 business days. Our free ERP Readiness Assessment tool can help evaluate your operational maturity.",
  },
  {
    id: "erp-02",
    category: "ERP",
    question: "What ERP platforms does Vipani implement?",
    answer:
      "We specialize in open, modern, and extensible ERP architectures such as Odoo (Community and Enterprise) and ERPNext, as well as integrations with NetSuite and tailored cloud database foundations. We select platforms based strictly on your workflow fit rather than vendor commission.",
  },
  {
    id: "web-01",
    category: "Websites",
    question: "How long does a corporate website redesign typically take?",
    answer:
      "A focused corporate website (5 to 10 page templates) typically takes 4 to 8 weeks from initial discovery and wireframes to CMS integration and production launch.",
  },
  {
    id: "web-02",
    category: "Websites",
    question: "Can our marketing team update pages without writing code?",
    answer:
      "Yes. We configure modern headless content management systems (such as Sanity or Strapi) that provide visual editing, live side-by-side previews, and drag-and-drop block builders without the risk of breaking design layouts.",
  },
  {
    id: "soft-01",
    category: "Software",
    question: "Who owns the code and intellectual property for custom software?",
    answer:
      "Your company owns 100% of the custom source code, database architecture, and intellectual property upon completion of the engagement. Vipani does not charge ongoing per-seat license fees for custom software we build for you.",
  },
  {
    id: "ecom-01",
    category: "E-commerce",
    question: "Can an e-commerce storefront support custom B2B wholesale pricing tiers?",
    answer:
      "Yes. Our digital commerce architectures allow commercial accounts to log in and automatically view their specific contract price books, trade credit limits, and bulk SKU order matrices while retail visitors view standard public pricing.",
  },
  {
    id: "auto-01",
    category: "Automation",
    question: "How does automated document processing handle non-standard invoice formats?",
    answer:
      "Our pipelines use algorithmic optical recognition paired with validated extraction rules. When confidence is high, documents post automatically; if an anomaly or handwritten note occurs, it routes to a human review queue for one-click verification.",
  },
  {
    id: "price-01",
    category: "Pricing",
    question: "How are Vipani's software and ERP projects priced?",
    answer:
      "We provide milestone-based, fixed-scope proposals for clearly defined projects so you have transparent budget certainty. For ongoing advisory, infrastructure maintenance, or continuous enhancements, we offer predictable monthly retainers.",
  },
  {
    id: "proc-01",
    category: "Project Process",
    question: "What is your approach to project communication and project management?",
    answer:
      "We work in two-week milestone cycles with scheduled review walkthroughs. Clients have direct access to our technical leads via a dedicated Slack or Teams channel, alongside transparent milestone roadmaps.",
  },
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "ERP (Enterprise Resource Planning)",
    category: "Business Systems",
    definition: "Software that manages and integrates the core parts of a business: finance, inventory, manufacturing, procurement, sales, and HR.",
    businessApplication: "Replaces disconnected spreadsheets with a single relational database so all departments share accurate, real-time data.",
  },
  {
    term: "CRM (Customer Relationship Management)",
    category: "Commercial Systems",
    definition: "A system for managing interactions, quotations, deal stages, and communications with current and prospective clients.",
    businessApplication: "Prevents leads and quotation follow-ups from slipping through cracks and provides visibility into future sales pipeline value.",
  },
  {
    term: "API (Application Programming Interface)",
    category: "Software Architecture",
    definition: "A formal set of rules and protocols allowing distinct software applications to communicate and transfer data automatically.",
    businessApplication: "Allows your e-commerce storefront to notify your warehouse ERP instantly when a customer completes an order online.",
  },
  {
    term: "Webhook",
    category: "Automation & Integration",
    definition: "An automated message or payload sent from one application to another when a specific event happens.",
    businessApplication: "A payment gateway triggers a webhook to your accounting system the moment a client credit card clears.",
  },
  {
    term: "General Ledger (GL)",
    category: "Finance & Accounting",
    definition: "The master accounting record of all financial transactions within a business, categorized by debit and credit accounts.",
    businessApplication: "Maintains true audit-ready financial statements for tax authorities, lenders, and executive boards.",
  },
  {
    term: "Bill of Materials (BOM)",
    category: "Manufacturing & Operations",
    definition: "A comprehensive inventory list of raw materials, sub-assemblies, and quantities needed to manufacture an end product.",
    businessApplication: "Allows manufacturing software to calculate exact production costs and automatically trigger raw material purchases.",
  },
  {
    term: "Headless CMS",
    category: "Web & Digital Experience",
    definition: "A content management system where the back-end content repository is separated from the front-end presentation website.",
    businessApplication: "Allows marketing teams to edit content easily while the website runs at sub-second speeds on modern frameworks like Next.js.",
  },
  {
    term: "CI/CD (Continuous Integration / Continuous Deployment)",
    category: "Cloud & DevOps",
    definition: "Automated pipelines that test, build, and deploy software code changes directly to cloud production servers.",
    businessApplication: "Enables new features and security fixes to launch in minutes with zero downtime for working staff.",
  },
  {
    term: "Business Intelligence (BI)",
    category: "Data & Reporting",
    definition: "Technologies and architectures used to transform raw business transaction data into meaningful dashboards and reports.",
    businessApplication: "Gives leadership real-time visibility into daily gross margins, customer acquisition costs, and inventory turnover.",
  },
  {
    term: "SaaS (Software-as-a-Service)",
    category: "Software Business Models",
    definition: "Software licensed on a subscription basis and centrally hosted on cloud servers, accessible via web browser.",
    businessApplication: "Avoids on-premise physical server purchases, though businesses must evaluate ongoing per-seat license costs vs. custom ownership.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "blog-01",
    slug: "signs-your-business-outgrown-spreadsheets",
    title: "5 Clear Signs Your Business Has Outgrown Disconnected Spreadsheets",
    type: "blog",
    category: "ERP & Operations",
    summary:
      "When spreadsheets bridge the gaps between your departments, operational friction and data errors compound quietly. Here are the 5 operational signals that indicate it's time for an integrated business system.",
    publishedAt: "November 2026",
    readTimeOrDuration: "6 min read",
    href: "/resources/blog/signs-your-business-outgrown-spreadsheets",
    author: {
      name: "Engineering Advisory Team",
      role: "Vipani Systems Architecture",
    },
    keyTakeaways: [
      "Version conflicts and accidental formula deletions are symptoms of structural data debt.",
      "Closing monthly books taking longer than 7 business days indicates manual accounting friction.",
      "Inventory blindspots between sales and warehouses lead to expensive expedited freight and stockouts.",
    ],
    contentParagraphs: [
      "Almost every successful business begins on spreadsheets. In the early stages, Excel or Google Sheets is flexible, free, and familiar. But as transaction volumes multiply, product catalogs expand, and departmental headcount grows, spreadsheets quietly turn from a productivity asset into an operational liability.",
      "The first warning sign is version sprawl. Multiple managers maintain their own slightly different version of the 'master' inventory or customer list. Numbers get updated in one file, while another department acts on outdated figures.",
      "The second warning sign is the time required to reconcile monthly financials. When bookkeepers spend two weeks collecting receipts, matching bank statements manually, and verifying inventory adjustments, management is always driving the business while looking through the rearview mirror.",
      "Transitioning to an integrated system does not mean buying an expensive, rigid enterprise suite. It means choosing an architecture that mirrors your actual daily workflows and gives leadership a single, trustworthy source of truth.",
    ],
  },
  {
    id: "blog-02",
    slug: "practical-guide-b2b-wholesale-ordering-portals",
    title: "A Practical Guide to Modernizing B2B Wholesale Ordering",
    type: "blog",
    category: "Digital Commerce",
    summary:
      "Why commercial trade accounts are demanding self-service digital ordering, and how to implement B2B wholesale catalogs without disrupting your sales reps.",
    publishedAt: "November 2026",
    readTimeOrDuration: "7 min read",
    href: "/resources/blog/practical-guide-b2b-wholesale-ordering-portals",
    author: {
      name: "Commercial Systems Lead",
      role: "Vipani Digital Commerce",
    },
    keyTakeaways: [
      "Commercial buyers prefer entering repeat SKU orders online over waiting for email quotes.",
      "Custom price books and Net-30 trade terms are mandatory for high trade adoption.",
      "Direct ERP stock reservation prevents embarrassing backorders on wholesale commitments.",
    ],
    contentParagraphs: [
      "For decades, wholesale distributors have accepted orders via phone, email, and fax. Sales representatives spend hours verifying customer discount tiers, checking whether warehouse bins have stock, and typing orders into accounting systems.",
      "Modern wholesale buyers—especially younger procurement managers—find this manual process frustrating. When they need to reorder 40 standard line items at 7:00 PM, they want to log in, see their agreed contract pricing, enter SKUs, and submit with instant confirmation.",
      "A successful B2B portal does not replace sales reps; it liberates them from manual order-entry clerk duties so they can focus on expanding account relationships and landing new commercial accounts.",
    ],
  },
  {
    id: "blog-03",
    slug: "avoiding-vendor-lock-in-enterprise-software",
    title: "How to Avoid Predatory Vendor Lock-in When Selecting Enterprise Software",
    type: "blog",
    category: "IT Strategy",
    summary:
      "Practical strategies for evaluating software vendors, understanding Total Cost of Ownership (TCO), and retaining complete control over your business data.",
    publishedAt: "October 2026",
    readTimeOrDuration: "8 min read",
    href: "/resources/blog/avoiding-vendor-lock-in-enterprise-software",
    author: {
      name: "Technical Advisory Director",
      role: "Vipani IT Consulting",
    },
    keyTakeaways: [
      "Verify that your business can export relational data cleanly in standard SQL or JSON formats.",
      "Be wary of proprietary scripting languages that require expensive specialized consultancies for minor tweaks.",
      "Consider open, self-hosted architectures when per-user license fees threaten to penalize company expansion.",
    ],
    contentParagraphs: [
      "When enterprise software vendors present sales demos, they highlight sleek dashboards and automated reports. Rarely do they discuss what happens five years later when your license fees increase by 30% and you discover your operational data is locked in a proprietary database format.",
      "Vendor lock-in occurs when the cost or technical complexity of leaving a software provider becomes so high that a company is forced to remain, regardless of service degradation or price increases.",
      "At Vipani, we advocate for architectural sovereignty. Choose platforms with open APIs, transparent database schemas, and standard programming languages. Ensure that you always own your data, your integrations, and your business logic.",
    ],
  },
];

export const tutorialsList: TutorialItem[] = [
  {
    id: "tut-01",
    slug: "preparing-inventory-data-for-erp-migration",
    title: "How to Prepare & Sanitize Inventory Data for ERP Migration",
    type: "tutorial",
    category: "ERP Implementation",
    summary: "Step-by-step guidance on auditing SKUs, establishing unit-of-measure conventions, and reconciling opening balances before migrating to an ERP.",
    readTimeOrDuration: "12 min read",
    difficulty: "Intermediate",
    href: "/resources/tutorials",
    steps: [
      {
        stepNumber: "01",
        title: "Standardize SKU & Item Codes",
        details: "Ensure every physical product has a unique, non-duplicative SKU code without special punctuation or spacing anomalies.",
      },
      {
        stepNumber: "02",
        title: "Define Units of Measure (UOM) Hierarchy",
        details: "Clearly establish purchasing units (e.g., Box of 24) vs. stock keeping units (Each) vs. sales units.",
      },
      {
        stepNumber: "03",
        title: "Conduct a Physical Pre-Migration Cycle Count",
        details: "Audit physical warehouse bins to reconcile discrepancies between spreadsheets and actual stock on shelves before exporting opening balances.",
      },
      {
        stepNumber: "04",
        title: "Map Opening Valuation to General Ledger",
        details: "Ensure total stock valuation matches the inventory asset balance on your balance sheet to avoid opening trial balance variances.",
      },
    ],
  },
  {
    id: "tut-02",
    slug: "designing-role-based-access-for-internal-tools",
    title: "Designing Role-Based Access Controls (RBAC) for Operations Portals",
    type: "tutorial",
    category: "Software Engineering",
    summary: "A technical guide to structuring user permissions, operational roles, and audit logging in custom business software.",
    readTimeOrDuration: "10 min read",
    difficulty: "Advanced",
    href: "/resources/tutorials",
    steps: [
      {
        stepNumber: "01",
        title: "Identify Functional Roles & Responsibilities",
        details: "Group users by operational duty: Operator, Dispatcher, Approver, and Executive Administrator.",
      },
      {
        stepNumber: "02",
        title: "Implement Least-Privilege Authorization Policies",
        details: "Restrict sensitive fields (e.g., supplier purchase costs, customer credit limits) to authorized leadership roles only.",
      },
      {
        stepNumber: "03",
        title: "Log Immutable Audit Records",
        details: "Record critical events (order approvals, credit adjustments, inventory write-offs) with user timestamp and IP address.",
      },
    ],
  },
];

export const ebookGuides: EBookGuide[] = [
  {
    id: "eb-01",
    slug: "erp-selection-guide",
    title: "The Mid-Market ERP Selection Guide",
    type: "ebook",
    category: "Enterprise Systems",
    summary:
      "A comprehensive, vendor-neutral guide to auditing operational workflows, evaluating TCO, and selecting the right ERP system without sales pressure.",
    readTimeOrDuration: "36 pages · PDF Guide",
    targetAudience: "COOs, CFOs, Managing Directors, and Operations Leaders",
    tableOfContents: [
      "1. Recognizing the Signs of System Fragmentation",
      "2. Mapping Core Workflows Before Looking at Software",
      "3. Open Source vs. Commercial SaaS ERP Comparison",
      "4. The Hidden Costs of Data Migration and Customization",
      "5. Managing Change and Training Staff for High Adoption",
    ],
    status: "Available",
    href: "/resources/ebooks",
  },
  {
    id: "eb-02",
    slug: "business-automation-playbook",
    title: "Practical Business Automation Playbook",
    type: "ebook",
    category: "Process Automation",
    summary:
      "How mid-sized companies identify high-impact repetitive workflows, connect systems via webhooks, and eliminate manual data entry.",
    readTimeOrDuration: "28 pages · PDF Guide",
    targetAudience: "Operations Directors and IT Managers",
    tableOfContents: [
      "1. The Automation Audit: Finding the 20% that saves 80%",
      "2. Document Extraction: Invoices, Packing Slips & POs",
      "3. Event-Driven Workflows Across CRM and Accounting",
      "4. Building Error-Handling and Human Review Safeguards",
    ],
    status: "Available",
    href: "/resources/ebooks",
  },
  {
    id: "eb-03",
    slug: "corporate-website-planning-guide",
    title: "Corporate Website Architecture & Planning Guide",
    type: "ebook",
    category: "Web & Digital Presence",
    summary:
      "Planning high-performance corporate websites that communicate authority, support modern headless CMS workflows, and convert B2B buyers.",
    readTimeOrDuration: "24 pages · PDF Guide",
    targetAudience: "Marketing Directors, Founders, and Commercial Leads",
    tableOfContents: [
      "1. Defining Information Architecture for Commercial Authority",
      "2. Why Jamstack (Next.js) Outperforms Legacy WordPress",
      "3. Headless Content Modeling for Non-Technical Teams",
      "4. Technical SEO Checklist for URL Migration",
    ],
    status: "Available",
    href: "/resources/ebooks",
  },
];

export const releaseNotesData: ReleaseNoteItem[] = [
  {
    version: "v2.4.0",
    releaseDate: "November 2026",
    summary: "Expanded multi-location warehouse transfer controls and enhanced document extraction OCR pipelines.",
    highlights: [
      "Added support for inter-warehouse transit tracking with automated goods-in-transit valuation.",
      "Enhanced PDF invoice parser with line-item tax breakdown extraction.",
    ],
    improvements: [
      "Accelerated general ledger query performance by 40% on databases exceeding 500,000 ledger entries.",
      "Updated B2B commerce quick-order matrix to support real-time stock allocation checks.",
    ],
    fixes: [
      "Resolved multi-currency rounding variance on foreign purchase order partial receipts.",
      "Fixed timezone offset issue on automated daily email executive KPI digests.",
    ],
  },
  {
    version: "v2.3.2",
    releaseDate: "October 2026",
    summary: "Performance enhancements for customer self-service portals and automated bank feed integrations.",
    highlights: [
      "Client statement PDF download generation accelerated to sub-second response times.",
      "Direct integration webhooks established for corporate banking settlement feeds.",
    ],
    improvements: [
      "Enhanced mobile responsive table navigation for field operations consoles.",
      "Streamlined two-factor authentication (2FA) enforcement for administrator roles.",
    ],
    fixes: [
      "Fixed barcode scanner autofocus bug on older Android rugged warehouse devices.",
    ],
  },
];
