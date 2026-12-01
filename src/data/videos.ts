export interface DashboardVideoItem {
  id: string;
  title: string;
  serviceCategory: string;
  category: "erp" | "software" | "ecommerce" | "automation" | "devops" | "web" | "general";
  duration: string;
  description: string;
  whatYouWillSee: string[];
  thumbnailLabel: string;
  isRealDemoAvailable: boolean;
  videoUrl?: string; // YouTube/Vimeo embed or direct MP4/WebM
  interactiveDemoType?: "erp-dashboard" | "portal-console" | "commerce-catalog" | "automation-flow";
}

export const dashboardVideos: DashboardVideoItem[] = [
  {
    id: "erp-overview",
    title: "Connected ERP Operations: General Ledger & Multi-Location Inventory",
    serviceCategory: "ERP Solutions",
    category: "erp",
    duration: "4:15",
    description:
      "A complete walkthrough of an active ERP environment demonstrating real-time inventory adjustments across regional warehouse hubs, automated purchase order generation, and general ledger reconciliation.",
    whatYouWillSee: [
      "Multi-warehouse stock level adjustments and cycle count entry",
      "Automated minimum threshold alerts triggering draft Purchase Orders",
      "Sales order confirmation directly reserving warehouse stock",
      "Real-time general ledger postings with automated tax breakdown",
    ],
    thumbnailLabel: "ERP Operational Hub Demo",
    isRealDemoAvailable: true,
    interactiveDemoType: "erp-dashboard",
  },
  {
    id: "web-cms-walkthrough",
    title: "Modern Corporate Web Architecture & Headless CMS Management",
    serviceCategory: "Website Development",
    category: "web",
    duration: "3:30",
    description:
      "See how non-technical marketing and executive staff edit pages, publish case studies, and manage navigation using an intuitive modern headless CMS connected to a Next.js frontend.",
    whatYouWillSee: [
      "Visual real-time preview of page edits before publishing",
      "Reordering content blocks and publishing new case studies",
      "Sub-second page transitions across mobile and desktop devices",
      "SEO metadata inspection and schema validation",
    ],
    thumbnailLabel: "Headless Web CMS Walkthrough",
    isRealDemoAvailable: true,
    interactiveDemoType: "portal-console",
  },
  {
    id: "portal-walkthrough",
    title: "Custom B2B Customer & Field Dispatch Portal Walkthrough",
    serviceCategory: "Custom Software Development",
    category: "software",
    duration: "3:50",
    description:
      "Walkthrough of a custom-engineered operations portal featuring role-based access for field technicians, administrative dispatchers, and commercial B2B clients.",
    whatYouWillSee: [
      "Field dispatch assignment board with live status updates",
      "Client self-service statement downloads and invoice payments",
      "Role-based permission switches between staff and admin tiers",
      "Direct API synchronization with underlying PostgreSQL database",
    ],
    thumbnailLabel: "Custom Software Operations Console",
    isRealDemoAvailable: true,
    interactiveDemoType: "portal-console",
  },
  {
    id: "ecommerce-admin-demo",
    title: "B2B Wholesale Ordering Catalog & Custom Pricing Tiers",
    serviceCategory: "E-commerce Development",
    category: "ecommerce",
    duration: "4:05",
    description:
      "Demonstration of a high-throughput B2B wholesale ordering portal showing custom contract pricing tiers, bulk SKU entry matrices, and instant inventory reservation.",
    whatYouWillSee: [
      "Logging in as different commercial tiers to view custom price books",
      "Bulk quick-order entry of 30+ SKUs with live stock validation",
      "Net-30 trade credit checkout and instant invoice generation",
      "Warehouse packing slip routing and order status notifications",
    ],
    thumbnailLabel: "B2B Wholesale Commerce Platform",
    isRealDemoAvailable: true,
    interactiveDemoType: "commerce-catalog",
  },
  {
    id: "automation-workflow-demo",
    title: "Automated Invoice Processing & Document Extraction Pipeline",
    serviceCategory: "AI & Automation",
    category: "automation",
    duration: "3:10",
    description:
      "Watch an automated event pipeline receive incoming vendor PDF invoices via email, extract line items algorithmically, validate amounts against purchase orders, and post to accounting.",
    whatYouWillSee: [
      "Email webhook ingestion of multi-page PDF documents",
      "Algorithmic line-item extraction with confidence scoring",
      "Automated 3-way matching check against existing purchase orders",
      "Human-in-the-loop review queue for low-confidence exceptions",
    ],
    thumbnailLabel: "Document Automation Engine",
    isRealDemoAvailable: true,
    interactiveDemoType: "automation-flow",
  },
  {
    id: "devops-pipeline-walkthrough",
    title: "Zero-Downtime Deployment & Cloud Telemetry Console",
    serviceCategory: "Cloud & DevOps",
    category: "devops",
    duration: "3:40",
    description:
      "Reviewing a production cloud environment on AWS featuring automated GitHub Actions CI/CD deployments, container health telemetry, and automated database backups.",
    whatYouWillSee: [
      "Triggering a production release with zero user interruption",
      "Real-time Grafana server performance and query latency metrics",
      "Automated multi-zone database replication failover testing",
      "Role-based IAM security policies and audit log review",
    ],
    thumbnailLabel: "Cloud DevOps Telemetry",
    isRealDemoAvailable: true,
    interactiveDemoType: "portal-console",
  },
  {
    id: "ui-ux-design-walkthrough",
    title: "Interactive Design Systems & Figma Component Token Architecture",
    serviceCategory: "UI/UX Design",
    category: "general",
    duration: "2:55",
    description:
      "Touring an enterprise design system in Figma showcasing tokenized color systems, WCAG 2.1 AA accessible typography scales, and interactive prototype states.",
    whatYouWillSee: [
      "Component token libraries mapping directly to Tailwind CSS",
      "Accessible high-contrast interactive states for data tables",
      "Clickable interactive walkthrough testing realistic user journeys",
      "Responsive design refactoring across mobile and widescreen viewports",
    ],
    thumbnailLabel: "Design System Architecture",
    isRealDemoAvailable: true,
    interactiveDemoType: "portal-console",
  },
  {
    id: "it-consulting-overview",
    title: "Technology Architecture Audit & Phased Modernization Planning",
    serviceCategory: "IT Consulting & Support",
    category: "general",
    duration: "3:25",
    description:
      "A strategic walkthrough of how Vipani conducts technology debt assessments, evaluates third-party software vendor RFPs, and creates pragmatic phased roadmaps.",
    whatYouWillSee: [
      "System architecture dependency mapping and single-point-of-failure analysis",
      "Total Cost of Ownership (TCO) comparisons between open vs. proprietary ERPs",
      "Disaster recovery and business continuity checklist review",
      "Quarterly technical roadmap review cadence for leadership",
    ],
    thumbnailLabel: "Technical Strategy Advisory",
    isRealDemoAvailable: true,
    interactiveDemoType: "portal-console",
  },
];
