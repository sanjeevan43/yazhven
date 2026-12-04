import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'web-apps',
    title: 'Web Application Development',
    shortDescription: 'Modern, high-performance web platforms built with React, TypeScript, and cloud-native serverless architectures.',
    fullDescription: 'We build fast, resilient web applications that convert complex business workflows into fluid, intuitive digital experiences. From single-page client dashboards to distributed SaaS platforms, our engineering emphasizes sub-second loads, strict typing, and accessible interfaces.',
    iconName: 'Globe',
    capabilities: [
      'Single Page Applications (SPA) & Micro-frontends',
      'Real-time dashboards & interactive data visualizations',
      'Progressive Web Apps (PWA) with offline capabilities',
      'State management & asynchronous event pipelines',
      'Strict TypeScript codebases with zero compile-time debt',
      'SEO optimization, web vitals tuning & automated testing'
    ],
    deliverables: [
      'Production-ready React/TypeScript codebase',
      'Component design system & style tokens',
      'Automated CI/CD deployment pipelines on Vercel/Cloudflare',
      'Comprehensive integration tests & unit test suite'
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vitest']
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Application Development',
    shortDescription: 'Native iOS and cross-platform mobile apps engineered for fluid gestures, offline state sync, and real-time transit telemetry.',
    fullDescription: 'Mobile engineering tailored for high reliability in the field. We craft responsive interfaces using Swift/SwiftUI and modern mobile architectures, with proven patterns for real-time geolocation streaming, push notifications, and background data synchronization.',
    iconName: 'Smartphone',
    capabilities: [
      'Native iOS development with Swift & SwiftUI',
      'Cross-platform mobile client architecture',
      'Real-time GPS coordinate streaming & background tracking',
      'Local caching, offline queueing & conflict resolution',
      'Biometric authentication & encrypted local storage',
      'App Store submission readiness & test flight pipelines'
    ],
    deliverables: [
      'Native mobile application package',
      'Background sync & push notification infrastructure',
      'Interactive Figma prototypes & design specs',
      'Store release documentation & API integration guides'
    ],
    technologies: ['Swift', 'SwiftUI', 'iOS SDK', 'Firebase Realtime DB', 'CoreLocation', 'PushKit']
  },
  {
    id: 'ai-integration',
    title: 'AI Integration & Intelligent Applications',
    iconName: 'Sparkles',
    shortDescription: 'Private, browser-local AI inference using WebGPU/WebLLM alongside modern LLM tool integrations.',
    fullDescription: 'We pioneer zero-cloud-cost, 100% private local AI applications running on client hardware via WebGPU and WebLLM. We eliminate recurring API bills, preserve user confidentiality, and integrate intelligent vector context retrieval directly into web applications.',
    capabilities: [
      'In-browser WebGPU inference with WebLLM (Qwen, SmolLM, Llama)',
      'Zero-API-key client-side intelligent chatbots & assistants',
      'Retrieval-Augmented Generation (RAG) & local context indexing',
      'Streaming responses, token generation telemetry & loop guardrails',
      'Edge model quantizations & hardware capability detection',
      'Safe text sanitization & prompt engineering defenses'
    ],
    deliverables: [
      'Client-side WebLLM engine provider & hook architecture',
      'Domain knowledge retrieval indexes & system prompts',
      'Hardware capability fallback & progress indicators',
      'Full documentation on model selection & weights caching'
    ],
    technologies: ['WebLLM', 'WebGPU', 'Transformers.js', 'React', 'Vector Indexing', 'Local IndexedDB']
  },
  {
    id: 'custom-software',
    title: 'Custom Software Engineering',
    shortDescription: 'Tailored software systems, workflow automation tools, and domain-specific enterprise solutions.',
    fullDescription: 'Every organization encounters unique workflow friction that off-the-shelf software cannot solve. We engineer purpose-built software solutions that integrate with existing pipelines, automate tedious multi-step operations, and provide clear operational control.',
    iconName: 'Code2',
    capabilities: [
      'Bespoke business workflow automation software',
      'Data mapping, batch parsing & ETL utilities',
      'Developer tooling & IDE extensions (VS Code API)',
      'Transactional reservation & scheduling systems',
      'Role-based access control (RBAC) & security auditing',
      'Legacy system migration & modernized data bridges'
    ],
    deliverables: [
      'Modular software architecture with clear separation of concerns',
      'Admin management panels & telemetry instrumentation',
      'Clean database schemas with migration scripts',
      'Technical architecture documentation & runbooks'
    ],
    technologies: ['TypeScript', 'Python', 'Node.js', 'PostgreSQL', 'SQL', 'VS Code Extension API']
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design & 3D Interactive Systems',
    shortDescription: 'Modern, high-touch user experiences, interactive 3D WebGL scenes, and cohesive design systems.',
    fullDescription: 'We merge visual refinement with mathematical precision. Our design discipline balances clarity, responsive layouts, ergonomic micro-interactions, and tasteful 3D WebGL scenes using Three.js and React Three Fiber to create unforgettable digital identities.',
    iconName: 'Palette',
    capabilities: [
      'Design systems, component libraries & semantic tokens',
      'Interactive 3D WebGL hero sculptures with Three.js / R3F',
      'Motion design with Framer Motion & spring physics',
      'Responsive design across mobile, tablet & ultra-wide screens',
      'Accessible color contrast & WCAG compliance',
      'User journey mapping, wireframing & rapid prototyping'
    ],
    deliverables: [
      'Production Tailwind token system & component styles',
      'Interactive Three.js 3D hero scene with graceful fallbacks',
      'Framer Motion interaction presets & reduced-motion fallbacks',
      'Complete typography scale & iconography kit'
    ],
    technologies: ['Three.js', 'React Three Fiber', 'Drei', 'Framer Motion', 'Tailwind CSS', 'Figma']
  },
  {
    id: 'backend-api',
    title: 'API & Backend Development',
    shortDescription: 'Scalable RESTful services, real-time sync pipelines, and normalized transactional databases.',
    fullDescription: 'Behind every reliable frontend lies an unyielding backend. We design and deploy high-throughput serverless endpoints, optimized SQL databases, and real-time pub/sub pipelines capable of handling burst traffic without data corruption.',
    iconName: 'Server',
    capabilities: [
      'RESTful API architecture & OpenAPI specification',
      'Relational database design & schema normalization',
      'Serverless micro-endpoints (Vercel Functions, Cloudflare Workers)',
      'Real-time websockets & event streaming sync',
      'Transactional safety & concurrency conflict resolution',
      'Input validation, sanitization & defensive rate limiting'
    ],
    deliverables: [
      'Documented API endpoints with automated validation',
      'Optimized database schemas & index strategy',
      'Serverless handlers with error tracing & logging',
      'Mock test harnesses for reproducible verification'
    ],
    technologies: ['Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'SQL', 'Firebase DB', 'Vercel Serverless']
  }
];
