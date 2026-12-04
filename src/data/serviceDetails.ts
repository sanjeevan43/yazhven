export interface ServiceSectionBlock {
  heading: string;
  summary: string;
  points: string[];
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface DedicatedServiceSpec {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  seoDescription: string;
  intro: string;
  timeline: string;
  ctaLabel: string;
  problemsSolved: string[];
  sections: ServiceSectionBlock[];
  features: string[];
  technologies: string[];
  processSteps: { step: string; title: string; detail: string }[];
  relatedProjectSlugs: string[];
  faqs: ServiceFaqItem[];
}

export const dedicatedServicesData: DedicatedServiceSpec[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Website Development',
    tagline: 'Fast, responsive business, corporate, portfolio, and landing websites engineered for conversion.',
    seoDescription:
      'Custom business, corporate, portfolio, landing page, and responsive website development by Yazhven Technologies.',
    intro:
      'Your website is your primary digital storefront. We engineer clean, high-speed websites tailored to business goals—combining crisp typography, responsive layouts across phones, tablets, and laptops, and measurable Core Web Vitals performance.',
    timeline: '2 – 5 Weeks depending on page count & custom 3D/motion scope',
    ctaLabel: 'Get a Website Quote',
    problemsSolved: [
      'Outdated templates that break or look cramped on phones and tablets',
      'Slow heavy websites losing visitors before the hero content loads',
      'Unclear messaging and buried contact forms failing to convert leads',
      'Missing SEO fundamentals (canonical links, schema, and semantic headings)',
    ],
    sections: [
      {
        heading: 'Business Website Development',
        summary: 'Structured company websites built to present services clearly and turn visitors into qualified enquiries.',
        points: ['Clear service architecture', 'Conversion-focused contact funnels', 'Local SEO & schema markup'],
      },
      {
        heading: 'Corporate Website Development',
        summary: 'Multi-department corporate platforms featuring brand governance, careers, investor/about pages, and insights.',
        points: ['Scalable multi-page navigation', 'Accessible WCAG AA contrast', 'Editorial CMS or typed content'],
      },
      {
        heading: 'Portfolio & Landing Page Development',
        summary: 'Interactive product launch pages and creative portfolios featuring 3D WebGL visuals and smooth scroll storytelling.',
        points: ['3D hero & video integration', 'Sub-second static asset delivery', 'Campaign-ready analytics hooks'],
      },
      {
        heading: 'E-commerce Website & Responsive Web Design',
        summary: 'Mobile-first responsive layouts crafted to convert shoppers cleanly across phones, tablets, and desktops.',
        points: ['Fluid breakpoints & touch targets', 'Product showcase & cart flows', 'Optimized image & font loading'],
      },
    ],
    features: [
      'SEO-friendly semantic HTML & metadata',
      'Mobile-first responsive layouts',
      'Contact & enquiry validation',
      'SSL, sitemap.xml & robots.txt readiness',
      'High Lighthouse performance scores',
      'Optional interactive 3D hero showcase',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Vercel'],
    processSteps: [
      { step: '01', title: 'Discovery & Sitemap', detail: 'Define target audience, page inventory, and conversion goals.' },
      { step: '02', title: 'Wireframes & Visual Design', detail: 'Establish responsive layouts, typography, and brand palette.' },
      { step: '03', title: 'Frontend Engineering', detail: 'Build modular React/TypeScript views with responsive QA.' },
      { step: '04', title: 'SEO & Launch', detail: 'Configure domain DNS, SSL, meta tags, and live monitoring.' },
    ],
    relatedProjectSlugs: ['pitchmap-platform', 'omniflow-mapper'],
    faqs: [
      {
        question: 'Will my website work properly on phones, tablets, and laptops?',
        answer: 'Yes. Every layout is tested across phone, tablet, laptop, and desktop viewports before launch.',
      },
      {
        question: 'Can you add custom 3D animations or product reveals?',
        answer: 'Yes. We integrate Three.js, React Three Fiber, Spline, and Framer Motion scroll choreography without sacrificing load speed.',
      },
    ],
  },
  {
    slug: 'web-application-development',
    title: 'Web Application Development',
    shortTitle: 'Web Apps & SaaS',
    tagline: 'Custom web apps, CRM portals, admin dashboards, and scalable SaaS platforms.',
    seoDescription:
      'Custom web application development, CRM, business management systems, admin dashboards, and SaaS platforms by Yazhven Technologies.',
    intro:
      'Unlike static brochure sites, web applications power daily operations inside your browser. We architect type-safe React & Node.js applications with real-time state, role-based permissions, and resilient APIs.',
    timeline: '4 – 12 Weeks based on workflows & integrations',
    ctaLabel: 'Request a Consultation',
    problemsSolved: [
      'Fragmented spreadsheets and manual status updates slowing daily operations',
      'Race conditions and data corruption under concurrent multi-user traffic',
      'Slow single-threaded UIs freezing when processing large customer datasets',
      'Lack of role-based permissions and auditable workflow history',
    ],
    sections: [
      {
        heading: 'What Is a Custom Web Application?',
        summary: 'Interactive browser software tailored to your exact workflows—accessible anywhere without OS installation.',
        points: ['Role-based user access', 'Live search, filters & bulk actions', 'Audit logs & validation'],
      },
      {
        heading: 'Business Management Systems & CRM',
        summary: 'Centralize leads, client pipelines, invoices, and team handoffs in a single unified workspace.',
        points: ['Customer lifecycle tracking', 'Automated status notifications', 'Exportable CSV/PDF reports'],
      },
      {
        heading: 'Enterprise Apps, Admin Dashboards & SaaS',
        summary: 'Multi-tenant SaaS products and operational dashboards built for clarity under heavy data loads.',
        points: ['Multi-tenant isolation', 'Real-time KPI telemetry', 'Subscription & billing hooks'],
      },
      {
        heading: 'API Integration, Security & Performance',
        summary: 'Strict server-side validation, encrypted transport, and clean third-party webhook orchestration.',
        points: ['REST & webhook pipelines', 'Input sanitization & rate limits', 'Code-split sub-second navigation'],
      },
    ],
    features: [
      'Strict TypeScript frontend & Node.js backend',
      'Role-based access control (RBAC)',
      'Real-time admin dashboards',
      'Third-party REST & webhook integrations',
      'Automated Vitest integration coverage',
      'Zero-downtime CI/CD deployments',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Vitest'],
    processSteps: [
      { step: '01', title: 'Workflow Mapping', detail: 'Document user roles, data models, and core state transitions.' },
      { step: '02', title: 'Database & API Contract', detail: 'Design normalized schemas and OpenAPI/JSON contracts.' },
      { step: '03', title: 'Iterative Sprint Builds', detail: 'Deliver tested modules with staging previews every sprint.' },
      { step: '04', title: 'Security Audit & Release', detail: 'Verify load handling, auth boundaries, and production telemetry.' },
    ],
    relatedProjectSlugs: ['cinema-booking-engine', 'omniflow-mapper'],
    faqs: [
      {
        question: 'Can you integrate our existing ERP or payment provider?',
        answer: 'Yes. We build dedicated API adapters and webhooks for payment gateways, CRMs, and internal databases.',
      },
      {
        question: 'How do you handle application security?',
        answer: 'We enforce input validation on both client and server, parameterized SQL queries, least-privilege tokens, and HTTPS.',
      },
    ],
  },
  {
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    tagline: 'Native iOS, Android, and cross-platform mobile applications built for reliability in the field.',
    seoDescription:
      'Android, iOS, and cross-platform mobile application development with real-time APIs and offline sync by Yazhven Technologies.',
    intro:
      'We engineer mobile applications designed for real-world network conditions—featuring fluid gestures, battery-aware location & telemetry sync, encrypted storage, and App Store / Play Store deployment readiness.',
    timeline: '6 – 14 Weeks from prototype to store submission',
    ctaLabel: 'Get Started on Mobile',
    problemsSolved: [
      'Field apps failing or losing unsaved user work in poor cellular coverage',
      'Excessive battery drain from unthrottled background GPS and network polling',
      'Inconsistent UI navigation and sluggish gesture response across screen sizes',
      'Complex App Store and Play Store compliance rejections delaying launch',
    ],
    sections: [
      {
        heading: 'iOS & Android App Development',
        summary: 'Platform-authentic native and cross-platform builds tailored for Apple iOS and Android ecosystems.',
        points: ['Native Swift / SwiftUI ergonomics', 'Responsive Android layouts', 'Hardware & sensor access'],
      },
      {
        heading: 'Cross-Platform & Business Applications',
        summary: 'Shared business logic with native UI responsiveness for field teams, logistics, and customer portals.',
        points: ['Offline queueing & sync', 'Push notifications & deep links', 'Biometric sign-in flows'],
      },
      {
        heading: 'Mobile UI/UX & Backend API Integration',
        summary: 'Thumb-friendly navigation paired with low-latency REST and real-time database synchronization.',
        points: ['Interactive Figma flows', 'Firebase & REST sync', 'Optimistic UI updates'],
      },
      {
        heading: 'App Security, Testing & Store Updates',
        summary: 'Automated regression checks, crash monitoring, and ongoing OS compatibility updates.',
        points: ['Encrypted local keychains', 'TestFlight & beta tracks', 'Post-launch OS maintenance'],
      },
    ],
    features: [
      'Native iOS (Swift / SwiftUI) engineering',
      'Real-time GPS & telemetry streaming',
      'Offline-first cache & conflict resolution',
      'Push notification & deep-link routing',
      'End-to-end API authentication',
      'App Store & Play Store release support',
    ],
    technologies: ['Swift', 'SwiftUI', 'iOS SDK', 'Firebase Realtime DB', 'CoreLocation', 'Node.js APIs'],
    processSteps: [
      { step: '01', title: 'Mobile UX Blueprint', detail: 'Map gestures, offline states, and device permissions.' },
      { step: '02', title: 'Prototype & API Sync', detail: 'Connect interactive screens to live staging APIs.' },
      { step: '03', title: 'Device QA Matrix', detail: 'Test across screen sizes, low-battery, and weak networks.' },
      { step: '04', title: 'Store Submission & Care', detail: 'Publish builds and monitor crash-free sessions.' },
    ],
    relatedProjectSlugs: ['aurafleet-telemetry', 'pitchmap-platform'],
    faqs: [
      {
        question: 'Do you support offline functionality in mobile apps?',
        answer: 'Yes. We design local persistence and queued background sync so field users never lose unsaved actions.',
      },
      {
        question: 'Do you handle App Store and Play Store submissions?',
        answer: 'Yes. We prepare store metadata, screenshots, privacy declarations, and beta testing builds.',
      },
    ],
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    tagline: 'Purpose-built management, billing, inventory, booking, and institutional software systems.',
    seoDescription:
      'Bespoke business software, inventory, billing, employee, school/college, and booking management systems by Yazhven Technologies.',
    intro:
      'When spreadsheets and generic SaaS tools create bottlenecks, custom software gives your organization exact operational fit—eliminating manual re-entry and unifying databases under clean interfaces.',
    timeline: '5 – 14 Weeks depending on modules & data migration',
    ctaLabel: 'Request a Demo',
    problemsSolved: [
      'Manual CSV cleanup and mismatched vendor data breaking database imports',
      'Expensive off-the-shelf SaaS licenses that still require manual workarounds',
      'Inventory, billing, and attendance stored across disconnected local files',
      'Context switching across external developer and operations tools',
    ],
    sections: [
      {
        heading: 'Business & Operations Management Systems',
        summary: 'Centralized platforms tailored to your approvals, multi-branch reporting, and audit trails.',
        points: ['Inventory & stock alerts', 'GST-ready billing & invoice systems', 'Employee attendance & payroll workflows'],
      },
      {
        heading: 'Education, Booking & Appointment Systems',
        summary: 'Structured portals for schools, colleges, clinics, and service providers with zero double-booking.',
        points: ['Student & faculty records', 'Concurrency-safe slot locking', 'Automated calendar reminders'],
      },
      {
        heading: 'Database Management & Data Pipelines',
        summary: 'Normalized SQL schemas, batch ETL importers, and fast analytical reporting views.',
        points: ['Relational integrity constraints', 'Bulk spreadsheet & CSV ingestion', 'Automated encrypted backups'],
      },
      {
        heading: 'Custom Integrations & Developer Tooling',
        summary: 'Connect legacy accounting tools, barcode scanners, printers, or IDE extensions seamlessly.',
        points: ['Custom REST & webhook bridges', 'Hardware & PDF export modules', 'Dedicated technical documentation'],
      },
    ],
    features: [
      'Inventory & multi-warehouse tracking',
      'Automated invoicing & PDF receipts',
      'Employee & role permissions matrix',
      'Academic / institutional portals',
      'Transactional booking concurrency locks',
      'Clean SQL database migration paths',
    ],
    technologies: ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'SQL', 'React', 'VS Code API'],
    processSteps: [
      { step: '01', title: 'Operations Audit', detail: 'Shadow existing spreadsheets and manual bottlenecks.' },
      { step: '02', title: 'Schema & Module Spec', detail: 'Define entities, permissions, and reporting outputs.' },
      { step: '03', title: 'Build & Data Migration', detail: 'Develop modules and safely import historical records.' },
      { step: '04', title: 'Team Onboarding', detail: 'Train staff and provide long-term SLA support.' },
    ],
    relatedProjectSlugs: ['omniflow-mapper', 'apexon-sentinel-tool'],
    faqs: [
      {
        question: 'Can you migrate our data from Excel or legacy databases?',
        answer: 'Yes. We build validated import scripts (including batch mapping engines like OmniFlow) to clean and migrate existing data.',
      },
      {
        question: 'Who owns the source code of custom software?',
        answer: 'Upon final milestone completion, full intellectual property and repository ownership transfer per the project agreement.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    tagline: 'Research-backed user experiences, interactive prototypes, 3D visuals, and scalable design systems.',
    seoDescription:
      'User research, wireframing, prototyping, web & mobile UI/UX design, and design systems by Yazhven Technologies.',
    intro:
      'Great software feels effortless before a single line of backend code runs. Our UI/UX studio bridges user research, wireframing, visual polish, and production-ready Tailwind/Figma design systems.',
    timeline: '2 – 6 Weeks for full UX research, prototypes & design system',
    ctaLabel: 'Start Your Design Project',
    problemsSolved: [
      'Confusing user journeys causing visitors to abandon forms and checkouts',
      'Inconsistent buttons, spacing, and typography across web and mobile views',
      'Low color contrast failing WCAG accessibility standards on sunlit screens',
      'Rework during development caused by skipping interactive wireframing',
    ],
    sections: [
      {
        heading: 'User Research & UX Architecture',
        summary: 'Uncover user friction early through journey mapping, task analysis, and clear information architecture.',
        points: ['User personas & flow charts', 'Low-friction onboarding paths', 'Clear hierarchy & navigation'],
      },
      {
        heading: 'Wireframing & Interactive Prototyping',
        summary: 'Validate layouts and transitions interactively in Figma & Google Stitch before full engineering begins.',
        points: ['Low & high-fidelity wireframes', 'Clickable multi-screen prototypes', 'Stakeholder review cycles'],
      },
      {
        heading: 'Website, Mobile App & 3D Interface Design',
        summary: 'Cohesive visual design across responsive websites, native mobile apps, and 3D WebGL experiences.',
        points: ['Responsive mobile & desktop specs', 'Spline & Three.js visual direction', 'Micro-interaction motion curves'],
      },
      {
        heading: 'Design Systems & Usability Testing',
        summary: 'Reusable component tokens, typography scales, and accessibility audits handed cleanly to developers.',
        points: ['Semantic color & spacing tokens', 'WCAG contrast verification', 'Usability walkthrough refinements'],
      },
    ],
    features: [
      'Complete Figma component libraries',
      'Google Stitch rapid layout exploration',
      'Interactive clickable prototypes',
      'Spline & 3D brand direction',
      'Accessible typography & contrast tokens',
      'Developer-ready CSS / Tailwind specs',
    ],
    technologies: ['Figma', 'Google Stitch MCP', 'Spline', 'Tailwind CSS', 'Framer Motion'],
    processSteps: [
      { step: '01', title: 'UX Research & Flows', detail: 'Define goals, user tasks, and screen hierarchy.' },
      { step: '02', title: 'Wireframes', detail: 'Iterate fast on structure before styling.' },
      { step: '03', title: 'Visual UI & Motion', detail: 'Apply brand palette, typography, and micro-interactions.' },
      { step: '04', title: 'Usability & Handoff', detail: 'Test edge states and deliver tokenized design specs.' },
    ],
    relatedProjectSlugs: ['pitchmap-platform', 'safeguard-platform'],
    faqs: [
      {
        question: 'Can you redesign an existing website or app?',
        answer: 'Yes. We audit existing usability bottlenecks and modernize both the visual identity and responsive layout.',
      },
      {
        question: 'Do we receive editable Figma files and design tokens?',
        answer: 'Yes. Every design engagement includes organized Figma files, components, and Tailwind/CSS token mappings.',
      },
    ],
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortTitle: 'E-commerce',
    tagline: 'High-converting online stores with product catalogs, carts, payments, inventory, and shipping.',
    seoDescription:
      'Custom e-commerce development with product management, shopping cart, payment gateways, inventory, and shipping integration.',
    intro:
      'We build fast, trustworthy e-commerce storefronts and back-office order engines engineered to maximize mobile checkout completion and simplify daily inventory operations.',
    timeline: '4 – 10 Weeks depending on catalog & payment integrations',
    ctaLabel: 'Request an E-commerce Quote',
    problemsSolved: [
      'Abandoned mobile carts caused by multi-step clunky checkout forms',
      'Overselling out-of-stock SKUs due to unverified inventory deduction',
      'Opaque order statuses forcing customers to message support repeatedly',
      'Slow uncached product galleries hurting search ranking and buyer trust',
    ],
    sections: [
      {
        heading: 'Online Store & Product Management',
        summary: 'Filterable product catalogs with variants, high-res galleries, and instant search.',
        points: ['Category, price & attribute filters', 'SKU variants & stock badges', 'SEO product metadata'],
      },
      {
        heading: 'Shopping Cart & Payment Gateway Integration',
        summary: 'Frictionless persistent carts and secure checkout supporting UPI, cards, and international gateways.',
        points: ['Instant cart drawer updates', 'Razorpay / Stripe webhook verification', 'Automated order confirmations'],
      },
      {
        heading: 'Order, Customer & Inventory Management',
        summary: 'Unified admin console to track fulfillment status, customer histories, and low-stock thresholds.',
        points: ['Real-time stock deduction', 'Customer order history portals', 'Refund & cancellation workflows'],
      },
      {
        heading: 'Shipping Integration, Security & Speed',
        summary: 'Courier tracking webhooks, HTTPS checkout hardening, and edge-cached storefront assets.',
        points: ['Dynamic shipping rate rules', 'Tracking link notifications', 'Fast mobile checkout UX'],
      },
    ],
    features: [
      'Mobile-first product & checkout UX',
      'Verified payment gateway webhooks',
      'Real-time inventory synchronization',
      'Order & customer management dashboard',
      'Shipping & tax rule engine',
      'SEO-ready product URLs & structured data',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Payment Webhooks'],
    processSteps: [
      { step: '01', title: 'Catalog & Tax Planning', detail: 'Structure SKUs, variants, shipping zones, and GST/tax rules.' },
      { step: '02', title: 'Storefront UX', detail: 'Design fast browsing, search, and low-friction checkout.' },
      { step: '03', title: 'Payment & Shipping Hooks', detail: 'Integrate payment gateways and fulfillment webhooks.' },
      { step: '04', title: 'Checkout QA & Launch', detail: 'Run end-to-end sandbox payment tests before going live.' },
    ],
    relatedProjectSlugs: ['pitchmap-platform', 'cinema-booking-engine'],
    faqs: [
      {
        question: 'Which payment gateways can you integrate?',
        answer: 'We integrate standard API-driven gateways including Razorpay and Stripe using verified server-side webhooks.',
      },
      {
        question: 'Can we manage products and orders ourselves?',
        answer: 'Yes. We provide a clean admin dashboard to add products, update stock, and process orders without touching code.',
      },
    ],
  },
  {
    slug: 'ai-automation-solutions',
    title: 'AI & Automation Solutions',
    shortTitle: 'AI & Automation',
    tagline: 'Private in-browser WebGPU AI assistants, custom chatbots, RAG workflows, and process automation.',
    seoDescription:
      'AI-powered applications, private WebGPU/WebLLM chatbots, workflow automation, and Gemini API integrations by Yazhven Technologies.',
    intro:
      'We help businesses adopt practical AI without runaway token bills or data-privacy compromises—spanning private in-browser WebGPU models (WebLLM), grounded RAG assistants, and automated backend data pipelines.',
    timeline: '3 – 8 Weeks depending on model & integration complexity',
    ctaLabel: 'Discuss Your AI Project',
    problemsSolved: [
      'Unpredictable recurring cloud AI token bills scaling with visitor traffic',
      'Privacy and compliance concerns sending sensitive data to third-party APIs',
      'Generic chatbots hallucinating pricing or services outside company docs',
      'Repetitive manual triage of inbound documents, CSVs, and support queries',
    ],
    sections: [
      {
        heading: 'AI-Powered Apps & Private In-Browser Chatbots',
        summary: 'Deploy custom AI assistants powered by WebGPU/WebLLM or official Gemini APIs grounded in your exact docs.',
        points: ['Zero-cloud-leakage WebGPU inference', 'Truthful RAG knowledge boundaries', 'Streaming conversational UI'],
      },
      {
        heading: 'Business Process & Workflow Automation',
        summary: 'Automate repetitive document intake, lead qualification, data transformation, and alert routing.',
        points: ['Automated spreadsheet/JSON mapping', 'Webhook-triggered summaries', 'Human-in-the-loop approvals'],
      },
      {
        heading: 'Intelligent Data Processing & API Integrations',
        summary: 'Extract structured fields from unstructured notes and route clean JSON straight into your CRM or SQL DB.',
        points: ['Schema-validated AI outputs', 'Rate-limited API orchestration', 'Fallback deterministic pipelines'],
      },
      {
        heading: 'Security, Privacy & Local Caching',
        summary: 'Keep proprietary business data isolated with self-hosted weights, IndexedDB caching, and strict prompt guardrails.',
        points: ['Self-hosted local model serving', 'Prompt injection & loop defenses', 'Zero unauthorized data retention'],
      },
    ],
    features: [
      'Private WebLLM / WebGPU in-browser AI',
      'Official Gemini API Node.js integration',
      'Domain-grounded RAG context retrieval',
      'Automated document & ETL workflows',
      'Streaming responses & fallback modes',
      'Strict privacy & output validation',
    ],
    technologies: ['WebLLM', 'WebGPU', '@google/genai', 'Node.js', 'TypeScript', 'React', 'IndexedDB'],
    processSteps: [
      { step: '01', title: 'Use-Case Triage', detail: 'Identify high-ROI automation bottlenecks and privacy constraints.' },
      { step: '02', title: 'Knowledge Grounding', detail: 'Structure verified company data and retrieval rules.' },
      { step: '03', title: 'Model & Pipeline Build', detail: 'Implement local WebGPU or API-backed inference with guardrails.' },
      { step: '04', title: 'Accuracy Evaluation', detail: 'Verify outputs against edge cases before production rollout.' },
    ],
    relatedProjectSlugs: ['safeguard-platform', 'omniflow-mapper'],
    faqs: [
      {
        question: 'Can an AI chatbot run without ongoing per-token API fees?',
        answer: 'Yes. Using WebGPU and WebLLM, lightweight quantized models execute directly in the visitor’s browser at zero API cost.',
      },
      {
        question: 'How do you prevent the AI from making up false answers?',
        answer: 'We ground prompts in verified knowledge context and enforce explicit fallback rules whenever data is outside scope.',
      },
    ],
  },
  {
    slug: 'cloud-deployment-solutions',
    title: 'Cloud & Deployment Solutions',
    shortTitle: 'Cloud & DevOps',
    tagline: 'Reliable cloud deployments, VPS setup, CI/CD automation, database hosting, and monitoring.',
    seoDescription:
      'Cloud deployment, VPS configuration, server management, database deployment, CI/CD, backups, and security by Yazhven Technologies.',
    intro:
      'Great code needs dependable infrastructure. We configure clean, reproducible cloud deployments, automated Git CI/CD pipelines, SSL domains, database backups, and uptime monitoring.',
    timeline: '1 – 3 Weeks for full environment setup & CI/CD automation',
    ctaLabel: 'Get Technical Support',
    problemsSolved: [
      'Fragile manual FTP/server uploads causing downtime during releases',
      'Unmonitored databases running without automated recovery snapshots',
      'Misconfigured DNS, SSL certificates, or CORS headers blocking API calls',
      'Oversized unoptimized frontend bundles slowing initial page hydration',
    ],
    sections: [
      {
        heading: 'Cloud Application & VPS Deployment',
        summary: 'Deploy static SPAs to global edge CDNs (Vercel) or full-stack Node.js/Python backends onto hardened VPS servers.',
        points: ['Zero-downtime preview & prod deploys', 'Reverse proxy & SSL certificates', 'Environment secret hygiene'],
      },
      {
        heading: 'Database, Domain & Hosting Configuration',
        summary: 'Provision PostgreSQL/SQL databases, configure DNS records, and tune caching headers for speed.',
        points: ['Automated connection pooling', 'DNS, SPF/DKIM email records', 'Immutable asset caching'],
      },
      {
        heading: 'CI/CD Automation & Application Monitoring',
        summary: 'Run automated typechecks, linters, and Vitest suites on every push before deploying to production.',
        points: ['GitHub Actions CI checks', 'Healthcheck & error alerting', 'Resource & latency metrics'],
      },
      {
        heading: 'Backup, Recovery & Server Security',
        summary: 'Scheduled database snapshots, firewall rules, and tested restore procedures.',
        points: ['Automated daily backups', 'Least-privilege SSH & firewall', 'Incident recovery runbooks'],
      },
    ],
    features: [
      'Vercel edge & Node.js server setup',
      'Automated Git CI/CD pipelines',
      'Custom domain & TLS/SSL setup',
      'PostgreSQL / database provisioning',
      'Scheduled backups & restore drills',
      'Health monitoring & log aggregation',
    ],
    technologies: ['Vercel', 'Node.js', 'GitHub Actions', 'PostgreSQL', 'Linux VPS', 'DNS / SSL'],
    processSteps: [
      { step: '01', title: 'Infrastructure Audit', detail: 'Assess traffic, compliance, and latency requirements.' },
      { step: '02', title: 'Environment Provisioning', detail: 'Configure hosting, databases, and environment secrets.' },
      { step: '03', title: 'CI/CD Pipeline', detail: 'Automate build, test, and deployment gates.' },
      { step: '04', title: 'Monitoring & Backups', detail: 'Enable uptime alerts and verified recovery backups.' },
    ],
    relatedProjectSlugs: ['cinema-booking-engine', 'apexon-sentinel-tool'],
    faqs: [
      {
        question: 'Do we keep ownership of our hosting and cloud accounts?',
        answer: 'Yes. We always deploy under your organization’s Vercel, cloud, or domain registrar accounts.',
      },
      {
        question: 'Can you optimize slow builds or large frontend bundles?',
        answer: 'Yes. We configure route code-splitting, asset compression, and edge caching to cut load times.',
      },
    ],
  },
  {
    slug: 'website-maintenance-support',
    title: 'Website Maintenance & Support',
    shortTitle: 'Maintenance & Support',
    tagline: 'Proactive updates, bug fixing, security patches, backups, and performance tuning.',
    seoDescription:
      'Ongoing website updates, bug fixing, security patching, backups, monitoring, and technical support by Yazhven Technologies.',
    intro:
      'Launching is day one. Our maintenance plans keep your website and web apps secure, fast, backed up, and up-to-date—so your team never gets stuck debugging broken dependencies or outdated content.',
    timeline: 'Monthly Retainer or On-Demand Support Packs',
    ctaLabel: 'Request Support',
    problemsSolved: [
      'Outdated npm/runtime packages accumulating security vulnerabilities',
      'Broken layout regressions or unnoticed form errors after third-party updates',
      'Stale site copy and pricing pages waiting weeks for developer availability',
      'Lack of proactive uptime checks, speed audits, and off-site backups',
    ],
    sections: [
      {
        heading: 'Website Updates, Content & Bug Fixing',
        summary: 'Fast turnaround on new sections, copy/product updates, layout adjustments, and regression bug fixes.',
        points: ['Rapid UI & copy updates', 'Cross-browser bug resolution', 'Dependency & TypeScript upgrades'],
      },
      {
        heading: 'Security Updates & Server Monitoring',
        summary: 'Regular npm/package vulnerability audits, SSL checks, and uptime monitoring.',
        points: ['CVE & dependency patching', 'Uptime & endpoint health checks', 'Error log triage'],
      },
      {
        heading: 'Performance Optimization & Backups',
        summary: 'Keep Core Web Vitals green and maintain clean restore points before every update.',
        points: ['Bundle & image optimization', 'Scheduled code & DB backups', 'Verified rollback readiness'],
      },
      {
        heading: 'Flexible Maintenance Plans',
        summary: 'Choose essential care, growth-stage retainers with monthly feature hours, or priority SLA support.',
        points: ['Clear monthly hour allocation', 'Direct engineering communication', 'Transparent monthly summaries'],
      },
    ],
    features: [
      'Priority bug fixing & UI updates',
      'Dependency & security patching',
      'Core Web Vitals tuning',
      'Automated backup verification',
      'Uptime & API monitoring',
      'Direct engineer support channel',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Vite', 'Vitest', 'GitHub', 'Vercel'],
    processSteps: [
      { step: '01', title: 'Codebase Onboarding', detail: 'Audit dependencies, hosting, and backup schedules.' },
      { step: '02', title: 'Baseline Health Check', detail: 'Resolve existing lint, security, or speed bottlenecks.' },
      { step: '03', title: 'Ongoing Care Cycle', detail: 'Apply updates, content edits, and monthly patches.' },
      { step: '04', title: 'Monthly Report', detail: 'Share uptime, speed, and completed task logs.' },
    ],
    relatedProjectSlugs: ['apexon-sentinel-tool', 'safeguard-platform'],
    faqs: [
      {
        question: 'Can you maintain a website built by another team?',
        answer: 'Yes. We start with a short technical audit to map the codebase, dependencies, and hosting setup.',
      },
      {
        question: 'How fast do you respond to urgent site issues?',
        answer: 'Active maintenance clients receive priority response within business hours (Monday–Friday, 9 AM–6 PM IST) and emergency escalation paths.',
      },
    ],
  },
];

