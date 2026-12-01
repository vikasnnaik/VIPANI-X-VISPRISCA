export interface IndustryDetail {
  slug: string;
  name: string;
  heroHeadline: string;
  heroDescription: string;
  challenges: {
    title: string;
    description: string;
  }[];
  solutions: {
    title: string;
    description: string;
  }[];
  keyCapabilities: string[];
  recommendedServices: {
    title: string;
    slug: string;
  }[];
  useCases: {
    title: string;
    problem: string;
    solution: string;
    outcome: string;
  }[];
}

export const industriesData: IndustryDetail[] = [
  {
    slug: "retail",
    name: "Retail & E-commerce",
    heroHeadline: "Connected systems for modern retail and omnichannel commerce.",
    heroDescription:
      "We help retail and omnichannel brands unify inventory across physical stores, warehouses, and online storefronts, eliminating stockouts and simplifying financial reconciliations.",
    challenges: [
      {
        title: "Inventory Disconnection",
        description: "Physical stores, regional warehouses, and online storefronts operate on separate software, resulting in overselling and stockouts.",
      },
      {
        title: "Manual End-of-Day Balancing",
        description: "Reconciling point-of-sale registers, payment gateway settlements, and bank balances takes hours of manual accounting time.",
      },
      {
        title: "Customer Data Fragmentation",
        description: "Inability to recognize recurring in-store customers online, limiting personalized reorders and loyalty rewards.",
      },
    ],
    solutions: [
      {
        title: "Omnichannel Inventory Sync",
        description: "Centralized stock ledger that updates product availability across Shopify, Amazon, physical POS, and warehouses in real time.",
      },
      {
        title: "Automated Financial Settlement",
        description: "Direct daily ledger posting connecting Stripe, card terminals, and bank accounts into your central ERP accounting.",
      },
      {
        title: "B2B & Retail Storefronts",
        description: "Sub-second digital commerce experiences optimized for conversion and frictionless mobile purchasing.",
      },
    ],
    keyCapabilities: [
      "Real-time POS and e-commerce inventory synchronization",
      "Automated multi-channel order routing to the nearest warehouse",
      "Integrated gift cards, store credit, and customer account profiles",
      "Barcode scanning for stock intake and cycle count audits",
    ],
    recommendedServices: [
      { title: "E-commerce Development", slug: "ecommerce-development" },
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "Website Development", slug: "website-development" },
    ],
    useCases: [
      {
        title: "Omnichannel Apparel Retailer",
        problem: "Managing 6 retail boutiques and an online storefront with separate stock logs, causing constant stockout cancellations.",
        solution: "Deployed a unified cloud ERP synchronizing store POS terminals with the central warehouse and online store.",
        outcome: "Real-time stock synchronization reduced order cancellations to near zero and streamlined stock replenishment.",
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Production",
    heroHeadline: "Production tracking, bill of materials, and supply chain control.",
    heroDescription:
      "We build and implement integrated manufacturing systems that connect shop-floor work orders, raw material procurement, batch traceability, and accurate finished-good margin rollups.",
    challenges: [
      {
        title: "Inaccurate Cost Rollups",
        description: "Fluctuating raw material prices and subcontracting costs make calculating true job margins on complex Bills of Materials difficult.",
      },
      {
        title: "Shop Floor Scheduling Gaps",
        description: "Workstations experience unplanned downtime when required raw materials or tooling have not arrived on time.",
      },
      {
        title: "Batch & Regulatory Traceability",
        description: "Tracing defective component batches through historical production logs requires days of manual paper audits.",
      },
    ],
    solutions: [
      {
        title: "Multi-Level BOM Architecture",
        description: "Dynamic Bills of Materials that calculate labor, machine hours, and raw material expenses to reveal exact job margins.",
      },
      {
        title: "Automated Material Procurement",
        description: "Production schedules automatically trigger purchase orders when raw material stock approaches safety thresholds.",
      },
      {
        title: "Shop Floor Terminal Work Orders",
        description: "Simple touch-screen workstations allowing machine operators to log production output, scrap rates, and completion times.",
      },
    ],
    keyCapabilities: [
      "Multi-level Bill of Materials (BOM) with dynamic cost rollups",
      "Machine capacity and workstation routing schedules",
      "Lot, batch, and serial number tracking from receipt to finished good",
      "Automated supplier purchase triggers based on production planning",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "Custom Software", slug: "custom-software" },
      { title: "AI & Automation", slug: "ai-automation" },
    ],
    useCases: [
      {
        title: "Custom Precision Component Fabricator",
        problem: "Calculating custom project quotes in Excel sheets without accurate visibility into scrap rates and fluctuating metal prices.",
        solution: "Implemented an ERP manufacturing module with live material price indexing and standardized routing workflows.",
        outcome: "Quotation turnaround dropped from 3 days to 4 hours with guaranteed profitable margin thresholds.",
      },
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    heroHeadline: "Project accounting, time tracking, and client collaboration portals.",
    heroDescription:
      "We help consulting firms, legal practices, engineering consultancies, and creative agencies streamline project billing, time allocation, milestone tracking, and client approvals.",
    challenges: [
      {
        title: "Unbilled Time & Revenue Leaks",
        description: "Staff track billable hours in disparate spreadsheets, leading to missed client billings and delayed monthly invoicing.",
      },
      {
        title: "Client Communication Friction",
        description: "Clients constantly email asking for project updates, past invoices, contract documents, and deliverable status.",
      },
      {
        title: "Resource Utilization Blindspots",
        description: "Management lacks visibility into which consultants are over-allocated and which projects are operating at a loss.",
      },
    ],
    solutions: [
      {
        title: "Integrated Project Accounting",
        description: "Connect timesheets and project milestones directly to automated client invoice generation.",
      },
      {
        title: "Dedicated Client Portals",
        description: "Provide clients with secure self-service access to milestone deliverables, shared files, and billing histories.",
      },
      {
        title: "Resource Capacity Planning",
        description: "Clear dashboards showing team billable utilization rates, project margin health, and upcoming staffing needs.",
      },
    ],
    keyCapabilities: [
      "Automated milestone and retainer billing generation",
      "Client collaboration portals with document approval sign-offs",
      "Project margin analysis comparing estimated vs. actual hours",
      "Direct integration with accounting ledgers and payment gateways",
    ],
    recommendedServices: [
      { title: "Custom Software", slug: "custom-software" },
      { title: "Website Development", slug: "website-development" },
      { title: "UI/UX Design", slug: "ui-ux-design" },
    ],
    useCases: [
      {
        title: "Engineering Consulting Practice",
        problem: "Closing monthly client billing took 10 business days due to manual collection of paper timesheets across 40 engineers.",
        solution: "Engineered an integrated project tracking portal with daily digital timesheet logging and automated PDF invoice generation.",
        outcome: "Monthly billing closeout dropped from 10 days to 24 hours, dramatically accelerating operating cash flow.",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics & Distribution",
    heroHeadline: "Multi-hub warehousing, fleet dispatch, and automated freight workflows.",
    heroDescription:
      "We build dependable software and ERP integrations for regional distributors, freight carriers, and 3PL warehouses that coordinate shipments, inventory, and billing seamlessly.",
    challenges: [
      {
        title: "Delayed Proof-of-Delivery Handoffs",
        description: "Paper delivery receipts take days to return to headquarters, delaying customer billing and carrier disbursements.",
      },
      {
        title: "Multi-Hub Warehouse Blindspots",
        description: "Unable to see whether nearby regional distribution hubs have surplus inventory before placing costly new factory orders.",
      },
      {
        title: "Rigid Legacy Dispatch Software",
        description: "Legacy desktop systems that cannot communicate with modern GPS trackers or shipping carrier APIs.",
      },
    ],
    solutions: [
      {
        title: "Unified Multi-Facility ERP",
        description: "Single centralized stock ledger tracking inventory across all transit hubs, warehouses, and freight trucks.",
      },
      {
        title: "Mobile Field & Driver Consoles",
        description: "Touch-friendly mobile apps for drivers to collect digital signatures, scan barcodes, and log delivery exceptions instantly.",
      },
      {
        title: "Automated Freight Invoicing",
        description: "Deliveries confirmed digitally trigger immediate customer invoice generation and carrier payment reconciliation.",
      },
    ],
    keyCapabilities: [
      "Real-time inter-warehouse stock transfer tracking",
      "Mobile barcode scanning and digital proof-of-delivery (ePOD)",
      "Automated carrier rate calculation and bill of lading generation",
      "Direct integration with regional freight APIs and GPS telemetry",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "Custom Software", slug: "custom-software" },
      { title: "AI & Automation", slug: "ai-automation" },
    ],
    useCases: [
      {
        title: "Regional Cold-Chain Distributor",
        problem: "Managing 3 storage facilities and 25 refrigerated delivery vehicles using paper manifests and phone calls.",
        solution: "Deployed a centralized warehouse management ERP integrated with driver mobile dispatch and automated temperature log records.",
        outcome: "Eliminated delivery manifest paperwork, reduced loading dock turnaround by 40%, and achieved real-time consignment tracking.",
      },
    ],
  },
  {
    slug: "education",
    name: "Education & EdTech",
    heroHeadline: "Student information architectures, admissions workflows, and tuition management.",
    heroDescription:
      "We design and build secure digital platforms for private academies, training institutes, and EdTech companies to manage admissions, student records, fee collection, and learning portals.",
    challenges: [
      {
        title: "Disjointed Student Data",
        description: "Admissions, grading, attendance, and tuition payments live in isolated spreadsheets and paper binders.",
      },
      {
        title: "Slow Admission Processing",
        description: "Manual review of applicant documentation creates weeks of administrative delays during enrollment periods.",
      },
      {
        title: "Fragmented Tuition Collection",
        description: "Chasing fee installment payments via manual bank receipts requires heavy administrative labor.",
      },
    ],
    solutions: [
      {
        title: "Integrated Student Record Systems",
        description: "Centralized database uniting student academic histories, attendance records, and guardian communications.",
      },
      {
        title: "Online Admission Portals",
        description: "Frictionless digital application workflows with document uploads, automated validation, and status tracking.",
      },
      {
        title: "Automated Tuition Billing",
        description: "Scheduled installment billing with online payment gateway links, automated payment reminders, and instant digital receipts.",
      },
    ],
    keyCapabilities: [
      "Self-service applicant and student portals",
      "Automated recurring installment payment gateways",
      "Role-based access for instructors, students, and administration",
      "Secure student record retention complying with privacy standards",
    ],
    recommendedServices: [
      { title: "Custom Software", slug: "custom-software" },
      { title: "Website Development", slug: "website-development" },
      { title: "UI/UX Design", slug: "ui-ux-design" },
    ],
    useCases: [
      {
        title: "Professional Training Academy",
        problem: "Processing 1,200 annual student applications via email attachments and manually tracking payment installments.",
        solution: "Engineered a custom enrollment and student portal with automated document verification and integrated installment billing.",
        outcome: "Admissions processing time cut by 70% and fee collection compliance reached 98% with zero manual spreadsheet reconciliation.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare & Life Sciences",
    heroHeadline: "Secure patient intake, clinic operations, and compliant record workflows.",
    heroDescription:
      "We build reliable, data-compliant digital tools for private clinics, diagnostic labs, and medical supply providers that eliminate paper clipboards, coordinate staff, and maintain strict data privacy.",
    challenges: [
      {
        title: "Paper Clipboards & Slow Intake",
        description: "Patients manually fill paper forms that staff must type into clinical systems, causing lobby congestion and typing errors.",
      },
      {
        title: "Strict Compliance & Data Privacy",
        description: "Ensuring sensitive medical records, patient data, and diagnostic results are securely encrypted with full audit trails.",
      },
      {
        title: "Inventory Tracking for Medical Supplies",
        description: "Tracking expiration dates and minimum threshold stock for high-value surgical items and pharmaceutical supplies.",
      },
    ],
    solutions: [
      {
        title: "Digital Patient Intake & Consent",
        description: "Secure, touch-friendly tablet and mobile intake forms that validate details and securely transmit records to clinicians.",
      },
      {
        title: "Encrypted Cloud Record Architectures",
        description: "HIPAA-aligned data pipelines with least-privilege role permissions, field-level encryption, and immutable audit logs.",
      },
      {
        title: "Medical Inventory Tracking",
        description: "Batch and expiration tracking for clinic supplies with automated replenishment alerts before items expire.",
      },
    ],
    keyCapabilities: [
      "Digital intake and self-service appointment scheduling",
      "Encrypted cloud database storage with role-based access",
      "Batch and expiration tracking for clinical inventories",
      "Automated appointment reminders via SMS and email",
    ],
    recommendedServices: [
      { title: "Custom Software", slug: "custom-software" },
      { title: "Cloud & DevOps", slug: "cloud-devops" },
      { title: "UI/UX Design", slug: "ui-ux-design" },
    ],
    useCases: [
      {
        title: "Specialty Outpatient Clinic Network",
        problem: "Patients waited 20 minutes in waiting rooms filling paper health questionnaires that receptionists manually typed into clinical software.",
        solution: "Deployed a digital pre-visit intake system allowing patients to complete forms on their mobile devices before arriving.",
        outcome: "Check-in time reduced to 2 minutes, transcription errors eliminated, and clinic throughput increased.",
      },
    ],
  },
  {
    slug: "startups",
    name: "High-Growth Startups",
    heroHeadline: "Pragmatic MVP engineering and scalable cloud architecture.",
    heroDescription:
      "We help venture-backed and bootstrapped technology startups engineer market-ready digital products, scalable web apps, and clean APIs without accumulating toxic architectural debt.",
    challenges: [
      {
        title: "Speed vs. Technical Debt",
        description: "Pressure to launch fast often results in messy, unmaintainable code that collapses under initial customer growth.",
      },
      {
        title: "Over-Engineering Trap",
        description: "Building complex microservices and premature infrastructure before proving product-market fit.",
      },
      {
        title: "Limited In-House Engineering Capacity",
        description: "Founders need senior full-stack engineering muscle to execute core features quickly without spending months recruiting.",
      },
    ],
    solutions: [
      {
        title: "Pragmatic Full-Stack MVPs",
        description: "Building production-quality web applications using modern, proven stacks (TypeScript, Next.js, PostgreSQL) that can scale.",
      },
      {
        title: "Scalable Cloud Architecture",
        description: "Dockerized container deployment with managed cloud databases and CI/CD automation ready for enterprise client scrutiny.",
      },
      {
        title: "Clean API Foundations",
        description: "Well-documented REST/GraphQL APIs that make mobile apps and third-party integrations straightforward down the road.",
      },
    ],
    keyCapabilities: [
      "Rapid prototype to production-grade software delivery",
      "Secure multi-tenant database architectures",
      "Stripe subscription billing and team seat management",
      "Automated CI/CD deployment pipelines on AWS or GCP",
    ],
    recommendedServices: [
      { title: "Custom Software", slug: "custom-software" },
      { title: "Cloud & DevOps", slug: "cloud-devops" },
      { title: "UI/UX Design", slug: "ui-ux-design" },
    ],
    useCases: [
      {
        title: "B2B SaaS Analytics Startup",
        problem: "Founders needed to launch a functional customer-facing portal and API within 10 weeks to secure enterprise pilot contracts.",
        solution: "Engineered a full-stack Next.js and PostgreSQL web application with role-based auth, Stripe billing, and clean OpenAPI docs.",
        outcome: "Launched on schedule, successfully onboarded initial commercial pilot customers, and easily passed technical due diligence.",
      },
    ],
  },
  {
    slug: "small-business",
    name: "Small & Mid-Sized Businesses (SMEs)",
    heroHeadline: "Modern business technology scaled to practical budgets.",
    heroDescription:
      "We help growing owner-operated businesses and mid-market firms graduate off chaotic spreadsheets, eliminate manual admin overhead, and build reliable digital foundations that support profitable growth.",
    challenges: [
      {
        title: "Outgrowing Spreadsheets",
        description: "Managing daily operations in Excel leads to version conflicts, accidental deletions, and zero real-time operational visibility.",
      },
      {
        title: "Priced Out by Big Consultancies",
        description: "Enterprise IT firms quote six-figure retainers that are out of touch with mid-market budgets and operational realities.",
      },
      {
        title: "Too Many Fragmented Subscriptions",
        description: "Paying for dozens of separate SaaS apps that don’t talk to each other, creating redundant data entry across teams.",
      },
    ],
    solutions: [
      {
        title: "Right-Sized ERP Implementation",
        description: "Configuring lightweight, open ERP platforms (Odoo/ERPNext) that unify accounting and inventory without exorbitant per-user license fees.",
      },
      {
        title: "Targeted Process Automation",
        description: "Connecting your existing tools through automated webhooks to eliminate hours of weekly administrative data entry.",
      },
      {
        title: "Authoritative Corporate Web Presence",
        description: "A fast, modern website that showcases your capabilities clearly and turns local or regional prospects into paying customers.",
      },
    ],
    keyCapabilities: [
      "Pragmatic ERP implementation matching your exact daily workflows",
      "Automated invoice matching and customer payment reminders",
      "Modern, fast website that positions your firm as an established leader",
      "On-call technical support and practical technology advisory",
    ],
    recommendedServices: [
      { title: "ERP Solutions", slug: "erp-solutions" },
      { title: "Website Development", slug: "website-development" },
      { title: "AI & Automation", slug: "ai-automation" },
    ],
    useCases: [
      {
        title: "Regional Commercial Services Contractor",
        problem: "Running a $6M operations business on scattered Excel files, resulting in late customer billing and slow supplier invoice approvals.",
        solution: "Implemented an integrated business management system uniting job scheduling, customer invoices, and vendor receipts.",
        outcome: "Cash collection cycles accelerated by 18 days, invoice disputes dropped to near zero, and management gained daily profit visibility.",
      },
    ],
  },
];
