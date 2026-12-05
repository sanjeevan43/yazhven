export interface WebsitePackage {
  id: string;
  tier: string;
  name: string;
  startingAt: string;
  priceRange: string;
  suitableFor: string;
  popular?: boolean;
  includes: string[];
}

export interface WebAppPackage {
  id: string;
  name: string;
  price: string;
  suitableFor: string;
}

export interface AdditionalServicePrice {
  service: string;
  price: string;
}

export const websitePackagesData: WebsitePackage[] = [
  {
    id: 'basic-website',
    tier: 'Basic',
    name: 'Basic Website',
    startingAt: 'Starting at ₹6,000',
    priceRange: '₹6,000 – ₹10,000',
    suitableFor: 'Suitable for small businesses, shops, personal brands and startups.',
    includes: [
      '3–5 website pages',
      'Professional website design',
      'Mobile and tablet responsive',
      'Home, About, Services and Contact pages',
      'WhatsApp integration',
      'Contact form',
      'Google Maps integration',
      'Basic SEO setup',
      'Social media integration',
      'Website deployment',
      '15 days of free support',
    ],
  },
  {
    id: 'professional-website',
    tier: 'Professional',
    name: 'Professional Website',
    startingAt: 'Starting at ₹15,000',
    priceRange: '₹15,000 – ₹20,000',
    suitableFor: 'Suitable for growing businesses and established companies.',
    popular: true,
    includes: [
      '5–10 website pages',
      'Custom UI/UX design',
      'Fully responsive design',
      'Advanced animations',
      'Contact and enquiry forms',
      'WhatsApp integration',
      'Google Maps integration',
      'Blog integration',
      'SEO optimization',
      'Google Analytics integration',
      'Performance optimization',
      'Domain and hosting configuration',
      '30 days of free support',
    ],
  },
  {
    id: 'premium-website',
    tier: 'Premium',
    name: 'Premium Website',
    startingAt: 'Starting at ₹25,000',
    priceRange: '₹25,000 – ₹30,000',
    suitableFor: 'Suitable for companies, brands and businesses requiring a premium online presence.',
    includes: [
      '10–15 website pages',
      'Premium custom UI/UX design',
      'Advanced animations and interactions',
      'Responsive design',
      'CMS integration',
      'Dynamic content management',
      'Blog management',
      'Advanced SEO setup',
      'Analytics integration',
      'Lead generation features',
      'Third-party API integration (one standard integration)',
      'Performance optimization',
      'Security configuration',
      'Deployment and launch',
      '45 days of free support',
    ],
  },
];

export const webAppPackagesData: WebAppPackage[] = [
  {
    id: 'basic-webapp',
    name: 'Basic Web Application',
    price: '₹15,000–₹20,000',
    suitableFor: 'Simple business tools',
  },
  {
    id: 'professional-webapp',
    name: 'Professional Web Application',
    price: '₹25,000–₹40,000',
    suitableFor: 'Business management systems',
  },
  {
    id: 'premium-webapp',
    name: 'Premium Web Application',
    price: '₹50,000–₹80,000',
    suitableFor: 'Advanced custom applications',
  },
  {
    id: 'enterprise-webapp',
    name: 'Enterprise Application',
    price: 'Custom Quote',
    suitableFor: 'Large business platforms',
  },
];

export const additionalServicesPricingData: AdditionalServicePrice[] = [
  { service: 'Additional Website Page', price: '₹1,000' },
  { service: 'Landing Page', price: '₹3,000' },
  { service: 'Blog Integration', price: '₹2,500' },
  { service: 'WhatsApp Integration', price: '₹1,000' },
  { service: 'Payment Gateway Integration', price: '₹4,000' },
  { service: 'Advanced SEO', price: '₹5,000' },
  { service: 'Website Redesign', price: '₹5,000 onwards' },
  { service: 'Website Maintenance', price: '₹1,000/month' },
];

export const pricingConditionsData: string[] = [
  'Domain and hosting charges are separate.',
  'Third-party subscriptions and API costs are separate.',
  'Two rounds of design revisions are included.',
  'Additional features are charged separately.',
  'Final pricing depends on project requirements.',
  'Support covers the agreed project scope; new development is not included.',
];

export interface FaqCategory {
  id: string;
  title: string;
  items: { question: string; answer: string }[];
}

export type EditorialStatus = 'published' | 'draft' | 'in_review' | 'scheduled';

export type SearchIntentType = 'Informational' | 'Commercial' | 'Transactional' | 'Comparison';

export interface ArticleAuthor {
  name: string;
  role: string;
  profilePath: string;
}

export interface ArticleReference {
  label: string;
  url: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  targetKeyword?: string;
  secondaryKeywords?: string[];
  pillar?: string;
  category:
    | 'Web Development'
    | 'Mobile App Development'
    | 'AI and Technology'
    | 'Business Digitalization'
    | 'Software Solutions'
    | 'Tutorials and Guides'
    | 'Industry News';
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
  status?: EditorialStatus;
  searchIntent?: SearchIntentType;
  author?: ArticleAuthor;
  featuredImage?: string;
  featuredImageAlt?: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  relatedLinks?: { label: string; to: string }[];
  relatedSlugs?: string[];
  references?: ArticleReference[];
}

export const faqCategoriesData: FaqCategory[] = [
  {
    id: 'general',
    title: 'General Company Questions',
    items: [
      {
        question: 'Where is Yazhven Technologies located and do you work globally?',
        answer: 'Yazhven Technologies is based in Tamil Nadu, India and partners remotely with startups, SMBs, and enterprises worldwide.',
      },
      {
        question: 'Who will we communicate with during a project?',
        answer: 'You collaborate directly with senior engineers and our founder—without non-technical middle layers.',
      },
    ],
  },
  {
    id: 'website',
    title: 'Website Development Questions',
    items: [
      {
        question: 'Do your websites adapt to laptops, tablets, and mobile phones?',
        answer: 'Yes. Every website is built mobile-first and verified across phone, tablet, laptop, and desktop viewports.',
      },
      {
        question: 'Can you include 3D graphics or logo reveal videos?',
        answer: 'Yes. We integrate Three.js, React Three Fiber, Spline, Framer Motion, and adaptive HTML5 video backgrounds.',
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile App Questions',
    items: [
      {
        question: 'Do you build for iOS, Android, or both?',
        answer: 'We build native iOS apps with Swift/SwiftUI as well as cross-platform mobile clients connected to shared REST/Firebase backends.',
      },
    ],
  },
  {
    id: 'custom-software',
    title: 'Custom Software Questions',
    items: [
      {
        question: 'Can you replace our manual Excel sheets with custom software?',
        answer: 'Yes. We build custom inventory, billing, booking, employee, and institutional software—plus automated data importers.',
      },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing and Billing',
    items: [
      {
        question: 'Are hosting and domain fees included in development packages?',
        answer: 'No. We help configure your domain and cloud hosting under accounts you own so you retain 100% control and pay providers directly.',
      },
      {
        question: 'Are revisions included?',
        answer: 'Yes. Every fixed package clearly specifies included revision rounds (typically 2 rounds per phase) before extra scope is billed.',
      },
    ],
  },
  {
    id: 'timeline',
    title: 'Project Timeline',
    items: [
      {
        question: 'How long does a typical website or web app take?',
        answer: 'Business websites typically take 2–4 weeks; custom web applications and mobile systems take 5–12 weeks depending on integrations.',
      },
    ],
  },
  {
    id: 'hosting',
    title: 'Hosting and Domain',
    items: [
      {
        question: 'Which hosting platforms do you recommend?',
        answer: 'We commonly deploy React/Vite sites and serverless APIs on Vercel and host dedicated Node.js/PostgreSQL workloads on managed cloud VPS.',
      },
    ],
  },
  {
    id: 'maintenance',
    title: 'Maintenance and Support',
    items: [
      {
        question: 'What happens after launch and what does maintenance cost?',
        answer:
          'Basic includes 15 days, Professional 30 days, and Premium 45 days of free post-launch support for the agreed scope. Ongoing Website Maintenance is available at ₹1,000/month.',
      },
    ],
  },
  {
    id: 'contracts',
    title: 'Payments and Contracts',
    items: [
      {
        question: 'How are payments structured?',
        answer: 'Projects are billed in clear milestones (for example 40–50% kickoff, staging review, and final production delivery) with formal scope agreements.',
      },
    ],
  },
];

export const blogArticlesData: InsightArticle[] = [
  {
    slug: 'technology-consulting-evaluating-software-companies-india',
    title: 'Technology Consulting: How to Evaluate Software Companies in India',
    pillar: 'Technology Consulting',
    targetKeyword: 'Software Technology Consulting India',
    searchIntent: 'Commercial',
    updatedAt: '2026-12-04',
    status: 'published',
    category: 'Software Solutions',
    readTime: '6 min read',
    publishedAt: '2026-12-04',
    excerpt:
      'An objective framework for comparing Indian software agencies across code quality, architecture ownership, SEO readiness, and transparent pricing.',
    sections: [
      {
        heading: '1. Audit Technical Depth Over Claims',
        body: 'Rather than relying on unverified ranking lists or self-proclaimed awards, review live web deployments, open-source developer tools, Core Web Vitals speed, and database concurrency architecture.',
      },
      {
        heading: '2. Verify IP, Hosting & Code Ownership',
        body: 'Reliable technology consulting partners register domains, GitHub repositories, analytics properties, and cloud servers directly in the client organization name with clear milestone pricing.',
      },
      {
        heading: '3. Align Tech Stack to Business Stage',
        body: 'Early-stage startups and growing Indian SMEs benefit most from maintainable TypeScript, React, Node.js/PostgreSQL, and modular architectures that any senior engineer can extend cleanly.',
      },
    ],
    relatedLinks: [
      { label: 'Explore About Yazhven & Philosophy', to: '/about' },
      { label: 'View Technology Stack (8 Categories)', to: '/technologies' },
      { label: 'Discuss Your Architecture', to: '/contact' },
    ],
  },
  {
    slug: 'website-development-cost-in-india-guide',
    title: 'Website Development Cost in India: Complete Transparent Breakdown',
    pillar: 'Website Development',
    targetKeyword: 'Website Development Cost in India',
    searchIntent: 'Transactional',
    updatedAt: '2026-12-01',
    status: 'published',
    category: 'Web Development',
    readTime: '6 min read',
    publishedAt: '2026-12-01',
    excerpt:
      'What businesses in India should budget for a fast, SEO-ready company website, custom web application, hosting, and ongoing care.',
    sections: [
      {
        heading: 'Business Website Pricing Tiers in India',
        body: 'In India, template websites differ sharply from engineered, responsive React sites. At Yazhven Technologies, Basic business websites (3–5 pages with WhatsApp, Google Maps, contact form, and baseline SEO) start at ₹6,000, Professional growth sites (5–10 pages, blog & analytics) start at ₹15,000, and Premium 10–15 page systems start at ₹25,000.',
      },
      {
        heading: 'Factors That Change Final Scope',
        body: 'Custom web application logic (dashboards starting from ₹15,000), Razorpay/Stripe payment gateways, CMS integrations, custom 3D WebGL visuals, and multi-location SEO pages determine the final engineering milestone plan.',
      },
      {
        heading: 'Avoiding Hidden Ownership Lock-In',
        body: 'Always confirm that your organization retains full domain registrar access, hosting accounts, source repositories, and Google Analytics ownership from launch day.',
      },
    ],
    relatedLinks: [
      { label: 'Compare Transparent Website Packages', to: '/pricing' },
      { label: 'Explore Website Development Specs', to: '/services/website-development' },
    ],
  },
  {
    slug: 'how-to-choose-a-software-development-company-in-india',
    title: 'How to Choose a Software Development Company in India',
    pillar: 'Custom Software Development',
    targetKeyword: 'Software Development Company in India',
    searchIntent: 'Commercial',
    updatedAt: '2026-11-28',
    status: 'published',
    category: 'Software Solutions',
    readTime: '6 min read',
    publishedAt: '2026-11-28',
    excerpt:
      'A technical founder’s checklist for evaluating engineering depth, TypeScript architecture, transparent pricing, and post-launch support across India.',
    sections: [
      {
        heading: 'Look Beyond Pretty Slide Decks',
        body: 'Inspect live deployed systems, source code structure, mobile Core Web Vitals, and error-handling rigor rather than generic portfolio mockups.',
      },
      {
        heading: 'Verify Concurrency, Validation & SEO Foundations',
        body: 'Production systems should prove atomic database handling (preventing double bookings or duplicate invoices), clean validation schemas, and semantic HTML built for Google Search discovery.',
      },
      {
        heading: 'Direct Communication with Senior Engineers',
        body: 'Working directly with the engineers building your database schemas and UI speeds delivery and eliminates costly translation layers.',
      },
    ],
    relatedLinks: [
      { label: 'View Custom Software Engineering', to: '/services/custom-software-development' },
      { label: 'Review Our 9-Stage Engineering Process', to: '/process' },
    ],
  },
  {
    slug: 'custom-software-vs-ready-made-software-india',
    title: 'Custom Software vs Ready-Made Software for Growing Indian Businesses',
    pillar: 'Custom Software Development',
    targetKeyword: 'Custom software vs ready-made software India',
    searchIntent: 'Comparison',
    updatedAt: '2026-11-24',
    status: 'published',
    category: 'Business Digitalization',
    readTime: '5 min read',
    publishedAt: '2026-11-24',
    excerpt:
      'Compare per-seat SaaS subscription costs against bespoke billing, inventory, and CRM systems engineered specifically around your workflow.',
    sections: [
      {
        heading: 'When Off-the-Shelf Tools Stop Scaling',
        body: 'Generic SaaS suites charge recurring per-user fees every month while forcing staff to maintain external spreadsheets for GST rules, dealer pricing, or custom approvals.',
      },
      {
        heading: 'When Bespoke Software Pays Back Fastest',
        body: 'Once operational teams exceed manual workarounds, custom web software owned outright by your company automates validation, unifies branch reporting, and eliminates recurring per-seat escalation.',
      },
    ],
    relatedLinks: [
      { label: 'Custom Software Development Service', to: '/services/custom-software-development' },
      { label: 'Chennai Software Engineering Hub', to: '/software-development-company-chennai' },
    ],
  },
  {
    slug: 'mobile-app-development-cost-india-startups',
    title: 'Mobile App Development Cost & Architecture Guide for Indian Startups',
    pillar: 'Mobile App Development',
    targetKeyword: 'Mobile App Development Cost in India',
    searchIntent: 'Commercial',
    updatedAt: '2026-11-21',
    status: 'published',
    category: 'Mobile App Development',
    readTime: '5 min read',
    publishedAt: '2026-11-21',
    excerpt:
      'Plan iOS and Android budgets wisely—understanding API backends, offline queueing, real-time GPS telemetry, and staged MVP releases.',
    sections: [
      {
        heading: 'What Drives Mobile App Cost',
        body: 'Key cost drivers include authentication roles, offline persistence queues, push notifications, real-time map tracking, payment gateway integration, and whether a synchronized web admin console is required.',
      },
      {
        heading: 'Shipping an MVP Without Technical Debt',
        body: 'Pair a disciplined mobile release with a modular TypeScript or Firebase backend so v1 ships fast and scales smoothly across Bengaluru, Hyderabad, Mumbai, and Tamil Nadu users.',
      },
    ],
    relatedLinks: [
      { label: 'Mobile App Development Specifications', to: '/services/mobile-application-development' },
      { label: 'Hyderabad Mobile App Hub', to: '/app-development-company-hyderabad' },
    ],
  },
  {
    slug: 'how-startups-build-first-saas-product-india',
    title: 'How Startups Can Build and Launch Their First SaaS Product',
    pillar: 'SaaS Development',
    targetKeyword: 'SaaS development for startups India',
    searchIntent: 'Informational',
    updatedAt: '2026-11-19',
    status: 'published',
    category: 'Software Solutions',
    readTime: '6 min read',
    publishedAt: '2026-11-19',
    excerpt:
      'Step-by-step architecture blueprint for SaaS founders covering multi-tenancy, role permissions, billing hooks, and lean React/Node launches.',
    sections: [
      {
        heading: 'Validate the Single High-Friction Workflow First',
        body: 'Instead of over-building 30 admin screens, launch a sharp React + TypeScript application that solves one high-value customer pain point reliably.',
      },
      {
        heading: 'Core SaaS Guardrails From Day One',
        body: 'Include tenant isolation, clean REST/webhook contracts, automated Vitest verification, and fast onboarding UX from sprint one.',
      },
    ],
    relatedLinks: [
      { label: 'Web App & SaaS Engineering', to: '/services/web-application-development' },
      { label: 'Bengaluru Startup & SaaS Hub', to: '/website-development-company-bengaluru' },
    ],
  },
  {
    slug: 'business-automation-benefits-eliminating-spreadsheets',
    title: 'Benefits of Business Automation for SMEs & Shops in India',
    pillar: 'Business Automation',
    targetKeyword: 'Business workflow automation India',
    searchIntent: 'Commercial',
    updatedAt: '2026-11-12',
    status: 'published',
    category: 'Business Digitalization',
    readTime: '4 min read',
    publishedAt: '2026-11-12',
    excerpt:
      'See how automated validation pipelines, customer portals, and privacy-first AI assistants save hours every week without cloud lock-in.',
    sections: [
      {
        heading: 'Reducing Manual Errors in CSV & Order Handling',
        body: 'Automated schema validation catches missing phone digits, broken email fields, and duplicate stock entries before corrupt data enters your database.',
      },
      {
        heading: 'Local Browser AI Assistants With Zero API Bills',
        body: 'Embedding a client-side WebGPU AI assistant lets staff and customers query approved manuals and pricing privately right inside the browser.',
      },
    ],
    relatedLinks: [
      { label: 'AI & Business Automation Solutions', to: '/services/ai-automation-solutions' },
      { label: 'OmniFlow Data Validation Case Study', to: '/work/omniflow-mapper' },
    ],
  },
  {
    slug: 'running-private-llms-in-browser-with-webgpu',
    title: 'Running Private LLMs Directly in the Browser with WebGPU & WebLLM',
    pillar: 'AI Application Development',
    targetKeyword: 'In-browser WebGPU AI development',
    searchIntent: 'Informational',
    updatedAt: '2026-11-18',
    status: 'published',
    category: 'AI and Technology',
    readTime: '5 min read',
    publishedAt: '2026-11-18',
    excerpt:
      'How Yazhven Technologies eliminates per-token cloud AI bills and protects user confidentiality using self-hosted WebGPU weights and IndexedDB caching.',
    sections: [
      {
        heading: 'Why Client-Side Inference Matters',
        body: 'Traditional AI widgets stream every user prompt to external cloud APIs, incurring recurring token costs and privacy overhead. With WebGPU, quantized 135M–500M parameter models run directly on visitor GPUs.',
      },
      {
        heading: 'Self-Hosted Weights & Instant Fallback',
        body: 'By hosting model shards locally alongside an IndexedDB cache and pairing WebLLM with a deterministic knowledge retriever, visitors receive zero-wait answers even before GPU weights finish warming up.',
      },
    ],
    relatedLinks: [
      { label: 'Explore Web-AI Engine', to: '/products/web-ai-engine' },
      { label: 'AI & Automation Solutions', to: '/services/ai-automation-solutions' },
    ],
  },
  {
    slug: 'device-adaptive-3d-websites-for-phones-tablets-laptops',
    title: 'Engineering Responsive 3D Websites Across Phones, Tablets, and Laptops',
    category: 'Web Development',
    readTime: '4 min read',
    publishedAt: '2026-11-04',
    excerpt:
      'Practical techniques for keeping Three.js scenes and 1080p 3D reveal videos sharp and uncropped across portrait phones and ultra-wide monitors.',
    sections: [
      {
        heading: 'Adaptive Vertical & Widescreen Framing',
        body: 'Cropping a 16:9 desktop hero video blindly onto a portrait phone cuts out key details. Serving a dedicated 9:16 vertical mobile stream paired with a live pixel-sampled obsidian backdrop keeps the 3D mark crisp across every viewport.',
      },
      {
        heading: 'Respecting Reduced Motion & GPU Budgets',
        body: 'Clamping devicePixelRatio and providing graceful 2D fallbacks guarantees smooth rendering without draining mobile batteries.',
      },
    ],
    pillar: 'UI/UX Design',
    targetKeyword: 'responsive 3D website design India',
    updatedAt: '2026-12-05',
    status: 'published',
    searchIntent: 'Informational',
    relatedLinks: [
      { label: 'UI/UX & 3D Interactive Design', to: '/services/ui-ux-design' },
      { label: 'Compare Design Tiers', to: '/pricing' },
    ],
    references: [{ label: 'web.dev Core Web Vitals Guide', url: 'https://web.dev/explore/learn-core-web-vitals' }],
  },
  {
    slug: 'ecommerce-development-guide-indian-retailers',
    title: 'E-Commerce Development for Indian Retailers: Fast Storefronts & GST Readiness',
    seoTitle: 'E-Commerce Development Guide India',
    metaDescription:
      'Architecture guide for Indian retail & D2C brands: UPI/Razorpay checkout, GST billing workflows, WebP speed, and SKU stock sync.',
    targetKeyword: 'E-commerce development for Indian retailers',
    secondaryKeywords: ['GST ecommerce India', 'Razorpay storefront development', 'D2C web development India'],
    pillar: 'E-commerce Development',
    category: 'Business Digitalization',
    readTime: '6 min read',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    status: 'published',
    searchIntent: 'Commercial',
    featuredImage: '/images/projects/pitchmap-platform.jpg',
    featuredImageAlt: 'Indian local commerce and digital storefront interface overview',
    excerpt:
      'How retail shops and D2C brands across India can build fast, mobile-first online stores integrated with UPI gateways and live inventory.',
    sections: [
      {
        heading: 'Designing Checkouts for Indian Mobile Shoppers',
        body: 'Over three-quarters of Indian retail shoppers browse over mobile data connections. Heavy storefront themes slow page loads and drop cart completions. Compressing product galleries to WebP and streamlining address + UPI/Razorpay steps protects conversion speed.',
      },
      {
        heading: 'Syncing Storefront Orders With Warehouse Stock & GST',
        body: 'Avoid manual double-entry between your online catalog and physical shop billing. Connect storefront webhooks directly to SKU inventory tables, automated invoice PDFs, and regional shipping calculations.',
      },
      {
        heading: 'Structured Product & Category SEO Foundations',
        body: 'Every product and collection page should output unique canonical tags, Schema.org Product availability (`InStock` / `OutOfStock`), crisp alt descriptions, and clean `/products/slug` URLs without duplicate parameter indexing.',
      },
    ],
    relatedLinks: [
      { label: 'E-commerce Development Services', to: '/services/ecommerce-development' },
      { label: 'Coimbatore Retail & Export Web Hub', to: '/web-development-company-coimbatore' },
      { label: 'Request an E-commerce Quote', to: '/contact?service=E-commerce+Development' },
    ],
    relatedSlugs: ['website-development-cost-in-india-guide', 'custom-software-vs-ready-made-software-india'],
    references: [{ label: 'Google Merchant Product Structured Data Docs', url: 'https://developers.google.com/search/docs/appearance/structured-data/product' }],
  },
  {
    slug: 'best-technology-stack-indian-startups-guide',
    title: 'Best Technology Stack for Indian Startups: Cost, Speed & Hiring Tradeoffs',
    seoTitle: 'Best Tech Stack for Indian Startups',
    metaDescription:
      'Practical framework comparing React TypeScript, Node.js, PostgreSQL, Python, and Firebase for early-stage Indian startups.',
    targetKeyword: 'Best technology stack for Indian startups',
    secondaryKeywords: ['startup SaaS stack India', 'React Node PostgreSQL India', 'MVP architecture startups'],
    pillar: 'SaaS Development',
    category: 'Software Solutions',
    readTime: '6 min read',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    status: 'published',
    searchIntent: 'Informational',
    featuredImage: '/images/projects/cinema-booking-engine.jpg',
    featuredImageAlt: 'High-concurrency React and SQL startup application architecture',
    excerpt:
      'Choose proven, hireable web, mobile, and database stacks that ship MVPs fast in Bengaluru, Chennai, or remote India without cloud bill shock.',
    sections: [
      {
        heading: 'Why Strict TypeScript Unifies Frontend & Backend Velocity',
        body: 'Small startup teams move faster when React web interfaces, validation schemas, and Node.js/Express APIs share TypeScript types cleanly—catching contract bugs at compile time rather than in production.',
      },
      {
        heading: 'Choosing Between PostgreSQL and Managed Real-Time Stores',
        body: 'Use PostgreSQL when transactions, multi-table joins, billing ledgers, or seat-lock concurrency matter. Pair with Firebase Hosting or managed realtime channels when instant auth, static edge delivery, or live GPS telemetry simplifies early deployment.',
      },
      {
        heading: 'Controlling AI & Cloud Costs Early',
        body: 'Instead of piping every simple user FAQ to metered LLM APIs, off-load domain support assistants to client-side WebGPU/WebLLM inference and reserve paid server compute cleanly for multi-step backend jobs.',
      },
    ],
    relatedLinks: [
      { label: 'Web Application & SaaS Development', to: '/services/web-application-development' },
      { label: 'Bengaluru Startup Hub', to: '/website-development-company-bengaluru' },
      { label: 'Explore 8-Category Tech Stack', to: '/technologies' },
    ],
    relatedSlugs: ['how-startups-build-first-saas-product-india', 'how-to-choose-a-software-development-company-in-india'],
    references: [{ label: 'PostgreSQL Concurrency Control Documentation', url: 'https://www.postgresql.org/docs/current/mvcc.html' }],
  },
  {
    slug: 'wordpress-vs-custom-website-small-business-india',
    title: 'WordPress vs Custom Website for Small Businesses in India: Honest Comparison',
    seoTitle: 'WordPress vs Custom Website India',
    metaDescription:
      'Compare WordPress CMS vs custom React/Vite websites on speed, security, maintenance cost (₹6,000+), and SEO control in India.',
    targetKeyword: 'WordPress vs custom website India',
    secondaryKeywords: ['small business website India', 'custom website vs template', 'first business website India'],
    pillar: 'Website Development',
    category: 'Web Development',
    readTime: '5 min read',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    status: 'published',
    searchIntent: 'Comparison',
    featuredImage: '/images/projects/omniflow-mapper.jpg',
    featuredImageAlt: 'Custom clean business web platform comparison architecture',
    excerpt:
      'When should an Indian small business or shop owner pick a CMS vs a pre-rendered custom React website—and what costs change over 3 years?',
    sections: [
      {
        heading: 'When WordPress Fits Best',
        body: 'If an internal marketing team plans to publish dozens of articles weekly via visual page builders and prefers standard PHP hosting, WordPress provides a familiar editorial backend—provided plugins are audited and kept patched.',
      },
      {
        heading: 'When a Custom Pre-Rendered Website Wins on Speed & Cost',
        body: 'For business storefronts, B2B manufacturers, and startups needing sub-second loads, zero plugin vulnerabilities, and interactive quote calculators or 3D showcases, pre-rendered React websites eliminate database server bottlenecks and launch cleanly from ₹6,000.',
      },
      {
        heading: 'Long-Term Ownership Checklist',
        body: 'Regardless of stack, register your domain and cloud account directly under your company email and avoid agencies locking your code inside proprietary builders.',
      },
    ],
    relatedLinks: [
      { label: 'Compare Basic, Pro & Premium Packages', to: '/pricing' },
      { label: 'Website Development Specifications', to: '/services/website-development' },
      { label: 'Hosur & Tamil Nadu SMB Websites', to: '/website-development-company-hosur' },
    ],
    relatedSlugs: ['website-development-cost-in-india-guide', 'business-automation-benefits-eliminating-spreadsheets'],
    references: [{ label: 'Google Search Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' }],
  },
  {
    slug: 'replacing-manual-spreadsheets-with-custom-software',
    title: 'When to Replace Spreadsheets with Custom Business Software',
    pillar: 'Business Automation',
    targetKeyword: 'Replace spreadsheets with custom software',
    searchIntent: 'Informational',
    updatedAt: '2026-10-21',
    status: 'published',
    category: 'Business Digitalization',
    readTime: '4 min read',
    publishedAt: '2026-10-21',
    excerpt:
      'Signs your growing team has outgrown shared spreadsheets—and how normalized SQL schemas and batch mappers streamline operations.',
    sections: [
      {
        heading: 'Hidden Costs of Spreadsheet Operations',
        body: 'Broken formulas, duplicate customer rows, and lack of role-based permissions slow down invoicing and inventory audits.',
      },
      {
        heading: 'Safe Incremental Migration',
        body: 'Using structured mapping pipelines like OmniFlow, historical spreadsheets can be validated and migrated cleanly into PostgreSQL without halting daily business.',
      },
    ],
    relatedLinks: [
      { label: 'OmniFlow CSV Validation Suite', to: '/work/omniflow-mapper' },
      { label: 'Custom Business Software', to: '/services/custom-software-development' },
    ],
  },
  {
    slug: 'transactional-concurrency-locks-in-booking-systems',
    title: 'Preventing Double Bookings with Database Concurrency Locks',
    pillar: 'Web Application Development',
    targetKeyword: 'Database concurrency locks booking web app',
    searchIntent: 'Informational',
    updatedAt: '2026-10-08',
    status: 'published',
    category: 'Software Solutions',
    readTime: '5 min read',
    publishedAt: '2026-10-08',
    excerpt:
      'How row-level locking and idempotent API design prevent race conditions in high-concurrency booking and ticketing engines.',
    sections: [
      {
        heading: 'Why Naive Check-Then-Insert Fails',
        body: 'When two users submit a reservation for the same slot in the same millisecond, application-level checks alone cause silent double-bookings.',
      },
      {
        heading: 'Atomic Transactions & Unique Constraints',
        body: 'Combining database unique keys with transactional locks guarantees strict consistency under burst load.',
      },
    ],
    relatedLinks: [
      { label: 'Seat Reservation Architecture Case Study', to: '/work/cinema-booking-engine' },
      { label: 'Web Application Development', to: '/services/web-application-development' },
    ],
  },
  {
    slug: 'mobile-offline-queueing-for-field-telemetry',
    title: 'Designing Offline-First Mobile Telemetry with Swift & Realtime Sync',
    pillar: 'Mobile App Development',
    targetKeyword: 'Offline-first mobile telemetry sync',
    searchIntent: 'Informational',
    updatedAt: '2026-09-25',
    status: 'published',
    category: 'Mobile App Development',
    readTime: '4 min read',
    publishedAt: '2026-09-25',
    excerpt:
      'Architectural patterns for battery-conscious GPS tracking and resilient sync queues when mobile connectivity drops.',
    sections: [
      {
        heading: 'Local Queue Persistence',
        body: 'Mobile clients in transit frequently cross dead zones. Writing events to an encrypted local queue before batch-syncing prevents data loss.',
      },
    ],
    relatedLinks: [
      { label: 'AuraFleet GPS Telemetry Case Study', to: '/work/aurafleet-telemetry' },
      { label: 'Mobile App Development', to: '/services/mobile-application-development' },
    ],
  },
  {
    slug: 'framer-motion-scroll-choreography-guide',
    title: 'Tutorial: Connecting Framer Motion useScroll to React Three Fiber',
    pillar: 'UI/UX Design',
    targetKeyword: 'Framer Motion useScroll React Three Fiber',
    searchIntent: 'Informational',
    updatedAt: '2026-09-12',
    status: 'published',
    category: 'Tutorials and Guides',
    readTime: '6 min read',
    publishedAt: '2026-09-12',
    excerpt:
      'Drive smooth 60 FPS 3D camera and sculpture animations directly inside useFrame using Framer Motion spring MotionValues without React re-renders.',
    sections: [
      {
        heading: 'Zero-Re-Render MotionValue Reads',
        body: 'Reading smoothScroll.get() inside Three.js useFrame keeps animation silky smooth across laptops and mobile browsers.',
      },
    ],
    relatedLinks: [
      { label: 'UI/UX & 3D Web Systems', to: '/services/ui-ux-design' },
      { label: 'Technologies Overview', to: '/technologies' },
    ],
  },
];

export const openPositionsData = [
  {
    id: 'frontend-3d-engineer',
    title: 'Frontend & 3D Web Engineer (React / TypeScript / Three.js)',
    type: 'Full-Time / Project Track',
    location: 'Remote / Tamil Nadu, India',
    summary:
      'Build accessible React/TypeScript platforms, Framer Motion scroll choreography, and interactive React Three Fiber or Spline 3D interfaces.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion', 'Vitest'],
  },
  {
    id: 'fullstack-node-engineer',
    title: 'Full-Stack Backend Engineer (Node.js / PostgreSQL)',
    type: 'Full-Time / Contract',
    location: 'Remote / Tamil Nadu, India',
    summary:
      'Architect REST APIs, normalized SQL schemas, concurrency-safe transactional workflows, and automated CI/CD deployments.',
    skills: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Python', 'REST APIs'],
  },
  {
    id: 'ui-ux-motion-designer',
    title: 'Product UI/UX & Motion Designer (Figma / Stitch / Spline)',
    type: 'Contract / Part-Time',
    location: 'Remote',
    summary:
      'Craft wireframes, Figma design systems, Google Stitch Bento layouts, and 3D visual assets optimized for responsive web & mobile products.',
    skills: ['Figma', 'Design Systems', 'Spline 3D', 'Responsive UX', 'Prototyping'],
  },
];

