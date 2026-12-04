export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  solutions: string[];
}

export interface TechnologyCategory {
  id: string;
  title: string;
  summary: string;
  items: { name: string; role: string }[];
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface TeamDiscipline {
  role: string;
  focus: string;
  capabilities: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary: 'HIPAA-conscious patient intake portals, clinic appointment scheduling, and privacy-first local AI tools.',
    solutions: ['Appointment & queue booking', 'Patient record dashboards', 'Offline-first mobile intake'],
  },
  {
    id: 'education',
    name: 'Education',
    summary: 'School & college management portals, student attendance systems, and interactive 3D learning tools.',
    solutions: ['Student & faculty portals', 'Fee billing & report cards', 'Course & quiz platforms'],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    summary: 'High-speed online storefronts, multi-warehouse inventory tracking, and automated order pipelines.',
    solutions: ['Custom online stores', 'Payment & shipping hooks', 'Inventory & GST billing'],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    summary: 'Vehicle inventory showcases, interactive 3D product configurators, and fleet telemetry dashboards.',
    solutions: ['3D vehicle/product views', 'Service booking portals', 'GPS fleet & diagnostics'],
  },
  {
    id: 'restaurants-hospitality',
    name: 'Restaurants & Hospitality',
    summary: 'Table reservation concurrency systems, digital QR menus, and multi-branch billing software.',
    solutions: ['Reservation & table locks', 'Order & kitchen workflows', 'Guest loyalty websites'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    summary: 'Interactive property showcases, 3D architectural previews, lead CRMs, and site-visit schedulers.',
    solutions: ['Property listing portals', '3D & video hero showcases', 'Lead capture & follow-up CRM'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    summary: 'Batch spreadsheet/ERP data mappers, shop-floor inventory control, and vendor dispatch portals.',
    solutions: ['Batch CSV/ERP data ETL', 'Raw material & SKU tracking', 'Supplier & invoice portals'],
  },
  {
    id: 'startups',
    name: 'Startups',
    summary: 'Rapid MVP web & mobile engineering, interactive launch websites, and SaaS product foundations.',
    solutions: ['Investor-ready 3D websites', 'Full-stack MVP builds', 'In-browser AI differentiators'],
  },
  {
    id: 'smbs',
    name: 'Small & Medium Businesses',
    summary: 'Practical automation replacing manual spreadsheets—websites, billing, CRM, and maintenance.',
    solutions: ['Business websites & SEO', 'Billing, HR & inventory', 'Ongoing support retainers'],
  },
];

export const technologyCategoriesData: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    summary: 'Strict TypeScript UI engineering focused on sub-second paint, accessibility, and 60 FPS motion.',
    items: [
      { name: 'React 18 / 19', role: 'Component UI architecture' },
      { name: 'TypeScript', role: 'End-to-end strict type safety' },
      { name: 'Vite', role: 'Fast HMR & code-split bundling' },
      { name: 'Tailwind CSS', role: 'Tokenized responsive styling' },
      { name: 'Framer Motion & GSAP', role: 'Scroll choreography & spring UI' },
      { name: 'Three.js / React Three Fiber / Spline', role: 'Interactive 3D WebGL scenes' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    summary: 'Clean REST APIs, webhook handlers, and serverless functions engineered for predictable throughput.',
    items: [
      { name: 'Node.js & Express', role: 'API servers & static model hosting' },
      { name: 'Python', role: 'Automation scripts & data pipelines' },
      { name: 'Vercel Serverless Functions', role: 'Edge & API contact handlers' },
      { name: 'REST & JSON Schema Validation', role: 'Typed request/response contracts' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development Technologies',
    summary: 'Field-ready native iOS and cross-platform clients engineered for real-time sync.',
    items: [
      { name: 'Swift & SwiftUI', role: 'Native iOS interfaces' },
      { name: 'iOS SDK & CoreLocation', role: 'Background GPS & telemetry' },
      { name: 'PushKit & Offline Queueing', role: 'Resilient mobile notifications' },
    ],
  },
  {
    id: 'database',
    title: 'Database Technologies',
    summary: 'Normalized relational schemas, concurrency locking, and client-side persistent caches.',
    items: [
      { name: 'PostgreSQL & SQL', role: 'Relational transactional storage' },
      { name: 'Firebase Realtime DB', role: 'Low-latency live telemetry sync' },
      { name: 'IndexedDB & LocalStorage', role: 'Offline state & WebLLM weight cache' },
    ],
  },
  {
    id: 'design-tools',
    title: 'UI/UX & 3D Design Tools',
    summary: 'Modern prototyping, AI-assisted layout exploration, and live 3D scene authoring.',
    items: [
      { name: 'Figma', role: 'Wireframes, prototypes & design systems' },
      { name: 'Google Stitch MCP', role: 'AI-assisted Bento & layout systems' },
      { name: 'Spline MCP', role: 'Interactive 3D scene authoring' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Hosting',
    summary: 'Automated edge deployments, SSL, DNS management, and Linux VPS operations.',
    items: [
      { name: 'Vercel', role: 'Global edge SPA & serverless hosting' },
      { name: 'GitHub Actions', role: 'Automated CI tests & build checks' },
      { name: 'Linux VPS / Reverse Proxy', role: 'Custom Node.js & API hosting' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    summary: 'Zero-leakage browser-local WebGPU inference paired with official Gemini API workflows.',
    items: [
      { name: 'WebLLM (@mlc-ai/web-llm)', role: 'Client-side WebGPU LLM execution' },
      { name: 'WebGPU', role: 'Hardware-accelerated browser compute' },
      { name: 'Google Gemini API (@google/genai)', role: 'Server-side generative workflows' },
      { name: 'Context RAG Indexing', role: 'Grounded domain knowledge retrieval' },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Development & Collaboration Tools',
    summary: 'Automated quality gates ensuring clean diffs and verified builds.',
    items: [
      { name: 'Vitest & Testing Library', role: 'Unit & UI integration suites' },
      { name: 'Oxlint & TypeScript Compiler', role: 'Fast static analysis & strict checks' },
      { name: 'Git & GitHub', role: 'Version control & code review' },
      { name: 'VS Code', role: 'Primary IDE & extension tooling' },
    ],
  },
];

export const ourProcessStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Understanding Client Requirements',
    summary: 'Align on business objectives, target users, device targets (phone, tablet, laptop), and technical constraints.',
    deliverable: 'Requirements & Scope Brief',
  },
  {
    step: '02',
    title: 'Research and Planning',
    summary: 'Audit existing workflows, select verified technologies, and map data schemas and 3D/AI feasibility.',
    deliverable: 'System Architecture Plan',
  },
  {
    step: '03',
    title: 'Proposal and Estimation',
    summary: 'Provide transparent milestone breakdowns, fixed or phased pricing, hosting notes, and delivery timelines.',
    deliverable: 'Milestone Roadmap & Quote',
  },
  {
    step: '04',
    title: 'UI/UX Design',
    summary: 'Create wireframes, Google Stitch / Figma visual systems, responsive breakpoints, and 3D scene prototypes.',
    deliverable: 'Interactive UI & Design Tokens',
  },
  {
    step: '05',
    title: 'Development',
    summary: 'Engineer modular React, TypeScript, Node.js, mobile, or WebGPU AI modules in iterative sprint builds.',
    deliverable: 'Staging Preview Builds',
  },
  {
    step: '06',
    title: 'Testing and Quality Assurance',
    summary: 'Execute Vitest suites, TypeScript strict builds, responsive device checks, and security validation.',
    deliverable: 'QA & Performance Sign-off',
  },
  {
    step: '07',
    title: 'Client Review',
    summary: 'Walk through live staging URLs together, gather feedback, and complete included revision refinements.',
    deliverable: 'Approved Release Candidate',
  },
  {
    step: '08',
    title: 'Deployment and Launch',
    summary: 'Configure custom domains, SSL, environment secrets, SEO metadata, and zero-downtime production rollout.',
    deliverable: 'Live Production System',
  },
  {
    step: '09',
    title: 'Maintenance and Support',
    summary: 'Provide ongoing dependency patches, backups, uptime checks, and iterative feature enhancements.',
    deliverable: 'Ongoing SLA & Health Reports',
  },
];

export const founderProfile = {
  name: 'Sanjeeva Moorthy M',
  role: 'Founder & Lead Software Architect',
  location: 'Tamil Nadu, India',
  bio: 'Software engineer focused on resilient web platforms, transactional backend systems, 3D interactive web graphics, and privacy-first client-side WebGPU AI architectures.',
  linkedin: 'https://www.linkedin.com/in/sanjeeva-moorthy-m-845917379',
  github: 'https://github.com/sanjeevan-code',
};

export const teamDisciplines: TeamDiscipline[] = [
  {
    role: 'Leadership & Architecture',
    focus: 'System design, database normalization, API contracts, and client technical advisory.',
    capabilities: ['Architecture blueprints', 'Concurrency & security audits', 'Milestone governance'],
  },
  {
    role: 'Full-Stack & Mobile Engineering',
    focus: 'Strict TypeScript frontends, Node.js/Express APIs, Swift/SwiftUI mobile apps, and CI/CD.',
    capabilities: ['React / Vite / Node.js', 'SQL & real-time telemetry', 'Automated Vitest suites'],
  },
  {
    role: 'UI/UX, Motion & 3D Studio',
    focus: 'Figma design systems, Google Stitch layouts, Spline / Three.js 3D scenes, and Framer Motion.',
    capabilities: ['Responsive multi-device UX', 'Interactive WebGL & 3D reveals', 'WCAG accessible contrast'],
  },
];

