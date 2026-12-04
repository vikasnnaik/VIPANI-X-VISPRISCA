export interface HomeFaq {
  question: string;
  answer: string;
}

/**
 * Answer-first FAQs for the home page (AEO/GEO). Each answer opens with a direct, quotable sentence
 * and stays consistent with service and pricing pages. Also emitted as FAQPage JSON-LD and in /llms.txt.
 */
export const homeFaqs: HomeFaq[] = [
  {
    question: "What does Vipani do?",
    answer:
      "Vipani is a business technology and growth company that builds ERP systems, websites, custom software, e-commerce stores, AI and workflow automation, and cloud infrastructure, and runs Meta (Facebook and Instagram) ads and affiliate marketing programs. One team designs, builds, launches and supports everything, so your systems and marketing work together.",
  },
  {
    question: "Who owns Vipani and where is it based?",
    answer:
      "Vipani is a company of Visprisca Private Limited, headquartered in Bengaluru, Karnataka, India. The team works with businesses across India and delivers projects for clients worldwide.",
  },
  {
    question: "Which ERP platforms does Vipani implement?",
    answer:
      "Vipani implements Odoo (Community and Enterprise) and ERPNext, integrates with NetSuite, and builds tailored cloud ERP foundations when off-the-shelf software does not fit. The platform is chosen for workflow fit, not vendor commission.",
  },
  {
    question: "How long does an ERP implementation or a new website take?",
    answer:
      "A focused corporate website typically takes 4 to 8 weeks. A mid-market ERP implementation covering finance, inventory and sales typically takes 8 to 14 weeks, and larger multi-entity or manufacturing rollouts are delivered in phases.",
  },
  {
    question: "How much do Vipani's projects cost?",
    answer:
      "Defined projects are quoted as fixed-scope, milestone-based proposals, so the budget is agreed before work starts. Ongoing support, ads management and continuous improvements are billed as predictable monthly retainers. The free website cost estimator and automation ROI calculator give an early estimate.",
  },
  {
    question: "Do we own the code, data and ad accounts?",
    answer:
      "Yes. Clients own 100% of the custom source code, databases and intellectual property Vipani builds, with no per-seat licence fees. Meta ad campaigns run inside the client's own Business Manager and ad account, so data and history always stay with the client.",
  },
  {
    question: "Can Vipani run Meta ads and affiliate marketing as well as build our systems?",
    answer:
      "Yes. Vipani manages Facebook and Instagram ad campaigns with Pixel and Conversions API tracking, and designs and runs commission-based affiliate and referral programs. Because the same team builds the website, landing pages and CRM integrations, every lead and sale is tracked end to end.",
  },
  {
    question: "How do we get started with Vipani?",
    answer:
      "Book a free consultation or email contact@visprisca.com. Vipani starts with a short discovery call to understand your goals and current systems, then shares a written scope, timeline and fixed proposal.",
  },
];
