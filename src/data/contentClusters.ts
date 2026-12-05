export interface ContentPillarCluster {
  id: string;
  name: string;
  pillarPath: string;
  targetKeyword: string;
  searchIntent: string;
  summary: string;
  clusterTopics: string[];
}

export const contentPillarsData: ContentPillarCluster[] = [
  {
    id: 'website-development',
    name: 'Website Development',
    pillarPath: '/services/website-development',
    targetKeyword: 'Website Development Company in India',
    searchIntent: 'Commercial / Transactional',
    summary: 'Responsive business, corporate, portfolio, and conversion-focused launch websites starting at ₹6,000.',
    clusterTopics: [
      'Website Development Cost in India',
      'WordPress vs Custom Website for Indian Businesses',
      'Website Speed Optimization & Core Web Vitals',
      'Website Maintenance & Security Checklist',
    ],
  },
  {
    id: 'web-application-development',
    name: 'Web Application Development',
    pillarPath: '/services/web-application-development',
    targetKeyword: 'Custom Web Application Development India',
    searchIntent: 'Commercial',
    summary: 'Role-based portals, CRMs, admin dashboards, and database-backed TypeScript web applications.',
    clusterTopics: [
      'Best Technology Stack for Indian Startups',
      'Database Concurrency Locks & Double-Booking Prevention',
      'Custom Web Apps vs Spreadsheets',
    ],
  },
  {
    id: 'mobile-application-development',
    name: 'Mobile App Development',
    pillarPath: '/services/mobile-application-development',
    targetKeyword: 'Mobile App Development Company in India',
    searchIntent: 'Commercial / Investigation',
    summary: 'Native iOS (Swift/SwiftUI) and cross-platform Android/iOS mobile applications with offline sync.',
    clusterTopics: [
      'Mobile App Development Cost & Architecture Guide in India',
      'Offline-First GPS Telemetry & Resilient Sync Queues',
    ],
  },
  {
    id: 'custom-software-development',
    name: 'Custom Software Development',
    pillarPath: '/services/custom-software-development',
    targetKeyword: 'Custom Software Development Company in India',
    searchIntent: 'Commercial / Comparison',
    summary: 'Bespoke inventory, GST billing, batch validation, and internal workflow software.',
    clusterTopics: [
      'Custom Software vs Ready-Made Software for Growing Indian Businesses',
      'How to Choose a Software Development Company in India',
    ],
  },
  {
    id: 'ecommerce-development',
    name: 'E-commerce Development',
    pillarPath: '/services/ecommerce-development',
    targetKeyword: 'E-commerce Website Development India',
    searchIntent: 'Commercial / Transactional',
    summary: 'Fast mobile storefronts, Razorpay/Stripe payments, GST billing hooks, and SKU stock portals.',
    clusterTopics: [
      'E-commerce Development Guide for Indian Retailers',
      'Optimizing Mobile Storefront Conversion & Core Web Vitals',
    ],
  },
  {
    id: 'saas-development',
    name: 'SaaS Development',
    pillarPath: '/services/web-application-development',
    targetKeyword: 'SaaS Development for Indian Startups',
    searchIntent: 'Informational / Commercial',
    summary: 'Multi-tenant architecture, user permissions, billing workflows, and lean React/Node.js MVPs.',
    clusterTopics: [
      'How Startups Can Build & Launch Their First SaaS Product',
      'Choosing TypeScript & PostgreSQL for SaaS Scale',
    ],
  },
  {
    id: 'ai-application-development',
    name: 'AI Application Development',
    pillarPath: '/services/ai-automation-solutions',
    targetKeyword: 'In-Browser WebGPU AI Development India',
    searchIntent: 'Informational / Technical',
    summary: 'Privacy-first client-side WebGPU/WebLLM assistants eliminating per-token cloud bills.',
    clusterTopics: [
      'Running Private LLMs Directly in the Browser with WebGPU & WebLLM',
      'Hybrid Knowledge Retrieval & Guardrails',
    ],
  },
  {
    id: 'business-automation',
    name: 'Business Automation',
    pillarPath: '/services/ai-automation-solutions',
    targetKeyword: 'Business Workflow Automation India',
    searchIntent: 'Commercial Investigation',
    summary: 'CSV validation pipelines, automated reporting, WhatsApp/email routing, and ERP connectors.',
    clusterTopics: [
      'Benefits of Business Automation for SMEs & Shops in India',
      'When to Replace Manual Spreadsheets with Custom Software',
    ],
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    pillarPath: '/services/ui-ux-design',
    targetKeyword: 'UI UX Design & 3D Web Studio India',
    searchIntent: 'Commercial / Tutorial',
    summary: 'Accessible design systems, Figma prototyping, and device-adaptive Three.js / Spline 3D web experiences.',
    clusterTopics: [
      'Engineering Responsive 3D Websites Across Phones, Tablets, and Laptops',
      'Connecting Framer Motion useScroll to React Three Fiber',
    ],
  },
  {
    id: 'technology-consulting',
    name: 'Technology Consulting',
    pillarPath: '/process',
    targetKeyword: 'Software Technology Consulting India',
    searchIntent: 'Commercial Investigation',
    summary: 'Objective vendor evaluation, architecture audits, IP ownership guidance, and MVP planning.',
    clusterTopics: [
      'Technology Consulting: How to Evaluate Software Companies in India',
      'Best Technology Stack for Indian Startups',
    ],
  },
];

export const blogCategorySlugMap: Record<string, string> = {
  'Web Development': 'web-development',
  'Mobile App Development': 'mobile-app-development',
  'AI and Technology': 'ai-and-technology',
  'Business Digitalization': 'business-digitalization',
  'Software Solutions': 'software-solutions',
  'Tutorials and Guides': 'tutorials-and-guides',
  'E-commerce & SaaS': 'ecommerce-and-saas',
};

export function getCategorySlug(category: string): string {
  return (
    blogCategorySlugMap[category] ||
    category
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  );
}
