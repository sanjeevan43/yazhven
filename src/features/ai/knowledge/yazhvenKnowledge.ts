export interface YazhvenKnowledge {
  company: {
    name: string;
    tagline: string;
    positioning: string;
    mission: string;
    vision: string;
    values: string[];
  };
  services: {
    title: string;
    description: string;
    keyDeliverables: string[];
  }[];
  products: {
    name: string;
    category: string;
    status: string;
    description: string;
    technologies: string[];
    link?: string;
  }[];
  portfolio: {
    title: string;
    category: string;
    problem: string;
    solution: string;
    technologies: string[];
  }[];
  technologies: {
    frontend: string[];
    mobile: string[];
    aiAnd3D: string[];
    backendAndCloud: string[];
  };
  developmentProcess: {
    step: string;
    title: string;
    description: string;
  }[];
  contact: {
    email: string;
    enquiryUrl: string;
    officeLocation: string;
    hours: string;
  };
}

export const yazhvenKnowledge: YazhvenKnowledge = {
  company: {
    name: 'Yazhven Technologies',
    tagline: 'We build digital products with purpose.',
    positioning: 'Software engineering, web and mobile applications, AI integration, digital products, and custom technology solutions.',
    mission: 'To build resilient, intelligent software and digital products that eliminate operational friction and deliver client-side privacy without artificial limits.',
    vision: 'A decentralized, high-performance future where intelligent applications run directly on client hardware with zero ongoing cloud extortion.',
    values: [
      'Engineering Rigor: Strict TypeScript, zero technical debt, and verifiable performance benchmarks.',
      'Privacy-First Intelligence: Bringing AI inference locally to visitor browsers via WebGPU.',
      'Transparent Collaboration: Clear pricing, truthful capability reporting, and direct developer communication.'
    ]
  },
  services: [
    {
      title: 'Web Application Development',
      description: 'Modern, high-performance web platforms built with React, TypeScript, and serverless architectures.',
      keyDeliverables: ['Production SPA/PWA codebases', 'Design system tokens', 'CI/CD pipelines', 'Vitest automated suites']
    },
    {
      title: 'Mobile Application Development',
      description: 'Native iOS and cross-platform apps engineered for fluid gestures, offline state sync, and real-time transit telemetry.',
      keyDeliverables: ['Native iOS package in Swift/SwiftUI', 'Real-time GPS coordinate streaming', 'App Store release configuration']
    },
    {
      title: 'AI Integration & Intelligent Applications',
      description: 'Private, browser-local AI inference using WebGPU and WebLLM alongside structured local retrieval contexts.',
      keyDeliverables: ['Client-side WebLLM engine', 'Zero-API-cost architecture', 'Local IndexedDB caching', 'Context retriever']
    },
    {
      title: 'Custom Software Engineering',
      description: 'Tailored enterprise software systems, data parsing utilities, and developer tooling (VS Code extensions).',
      keyDeliverables: ['Modular business automation pipelines', 'Normalized database architectures', 'Admin management dashboards']
    },
    {
      title: 'UI/UX Design & 3D Interactive Systems',
      description: 'Modern user interfaces, interactive 3D WebGL scenes using Three.js and React Three Fiber, and accessible design tokens.',
      keyDeliverables: ['Interactive 3D WebGL hero sculpture', 'Tailwind CSS design token system', 'Framer Motion micro-animations']
    },
    {
      title: 'API & Backend Development',
      description: 'High-throughput serverless endpoints, optimized relational databases, and real-time data sync pipelines.',
      keyDeliverables: ['RESTful API specifications', 'Normalized SQL schemas', 'Transactional concurrency locks']
    }
  ],
  products: [
    {
      name: 'Yazhven Web-AI Engine',
      category: 'AI & Machine Learning',
      status: 'Available',
      description: 'Zero-API-cost, 100% client-side local browser AI assistant module powered by WebGPU and WebLLM.',
      technologies: ['WebLLM', 'WebGPU', 'React', 'TypeScript', 'IndexedDB'],
      link: '/assistant'
    },
    {
      name: 'OmniFlow Data Mapping Platform',
      category: 'Enterprise Data Tools',
      status: 'Available',
      description: 'Visual CSV column mapping and automated batch schema validation tool handling 100k+ rows.',
      technologies: ['React', 'TypeScript', 'Web Workers', 'Firebase'],
      link: 'https://omniflow-8665a.web.app/'
    },
    {
      name: 'Apexon API Sentinel',
      category: 'Developer Tools',
      status: 'Available',
      description: 'Published Visual Studio Code extension for in-editor REST API testing and response latency monitoring.',
      technologies: ['TypeScript', 'VS Code Extension API', 'Node.js'],
      link: 'https://open-vsx.org/extension/sanjeevan43/apexon'
    },
    {
      name: 'TransitSync Fleet Suite',
      category: 'Mobile & IoT Systems',
      status: 'In Development',
      description: 'Dual-application mobile transit telemetry and real-time guardian monitoring system.',
      technologies: ['Swift', 'SwiftUI', 'Firebase Realtime DB', 'CoreLocation']
    },
    {
      name: 'NeuralEdge Studio',
      category: 'AI & Machine Learning',
      status: 'Concept',
      description: 'Browser-native visual workflow builder for local AI agents and client-side RAG pipelines.',
      technologies: ['React', 'WebLLM', 'Three.js', 'WebGPU']
    }
  ],
  portfolio: [
    {
      title: 'AuraFleet Telemetry & Dispatch Architecture (Demo)',
      category: 'Mobile & IoT',
      problem: 'Distributed fleets require low-latency location streaming and boundary breach alerts without excessive mobile battery drain.',
      solution: 'Demonstration telemetry ingestion architecture with sub-second GPS coordinate sync, geofence polygon checks, and automated guardian alert dispatch.',
      technologies: ['Swift', 'SwiftUI', 'Firebase', 'Python', 'CoreLocation']
    },
    {
      title: 'OmniFlow Data Pipeline',
      category: 'Developer Tools',
      problem: 'Complex vendor spreadsheets with mismatched headers broke database ingest pipelines.',
      solution: 'Drag-and-drop column matching UI with multithreaded client-side Web Workers parsing 100k+ rows without freezing.',
      technologies: ['React', 'TypeScript', 'Web Workers', 'Tailwind CSS']
    },
    {
      title: 'Apexon API Sentinel',
      category: 'Developer Tools',
      problem: 'Switching to external desktop API clients disrupted developer coding flow.',
      solution: 'Published VS Code extension providing native workspace HTTP testing and millisecond telemetry.',
      technologies: ['TypeScript', 'VS Code API', 'Node.js']
    },
    {
      title: 'High-Concurrency Seat Reservation Architecture',
      category: 'Web Applications',
      problem: 'Simultaneous movie ticket sales caused double-booking race conditions.',
      solution: 'Normalized relational SQL schema with transactional pessimistic locks and automated hold timers.',
      technologies: ['SQL', 'PostgreSQL', 'Python']
    }
  ],
  technologies: {
    frontend: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    mobile: ['Swift', 'SwiftUI', 'iOS SDK', 'CoreLocation', 'Mobile Geolocation APIs'],
    aiAnd3D: ['WebLLM', 'WebGPU', 'Three.js', 'React Three Fiber', 'Drei', 'Local IndexedDB RAG'],
    backendAndCloud: ['Node.js', 'Python', 'PostgreSQL', 'SQL', 'Firebase Realtime DB', 'Vercel Serverless Functions']
  },
  developmentProcess: [
    { step: '01', title: 'Discovery & System Scoping', description: 'Deep architectural analysis of technical constraints, target devices, and performance goals.' },
    { step: '02', title: 'Architecture & Token Design', description: 'Design tokens, database schemas, API contracts, and 3D scene asset budgets.' },
    { step: '03', title: 'Sprint Iterations & Prototyping', description: 'Bi-weekly builds with end-to-end integration and real-device testing.' },
    { step: '04', title: 'Verification & Automated Audits', description: 'Comprehensive Vitest unit tests, Web Vitals profiling, and WebGPU fallback checks.' },
    { step: '05', title: 'Vercel Deployment & Launch', description: 'Edge-optimized production rollout with security headers and automated CI.' }
  ],
  contact: {
    email: 'contact@yazhven.com',
    enquiryUrl: '/contact',
    officeLocation: 'Tamil Nadu, India (Serving Global Clients)',
    hours: 'Monday – Friday, 9:00 AM – 6:00 PM IST'
  }
};

// Aliases for backwards compatibility
export const yalvenKnowledge = yazhvenKnowledge;
export type YalvenKnowledge = YazhvenKnowledge;
