import { ProductItem } from '../types';

export const productsData: ProductItem[] = [
  {
    id: 'web-ai-engine',
    slug: 'web-ai-engine',
    name: 'Yazhven Web-AI Engine',
    tagline: 'Zero-API-cost, 100% client-side local browser AI assistant powered by WebGPU & WebLLM.',
    category: 'AI & Machine Learning',
    status: 'Available',
    shortDescription: 'A standalone in-browser AI inference module that runs open-weight LLMs directly inside visitor browsers with zero cloud costs and zero privacy leaks.',
    fullDescription: 'The Yazhven Web-AI Engine delivers full conversational AI capabilities without relying on external API subscriptions or sending private user data to third-party servers. Using WebGPU acceleration, it automatically selects lightweight models (such as SmolLM2-135M on mobile and Qwen2.5-0.5B on desktop), caches model weights in browser IndexedDB, and pairs them with structured domain retrieval contexts.',
    features: [
      '100% Client-Side Inference: Runs locally on the user GPU via standard WebGPU APIs',
      'Zero API Cost: Eliminates token bills, subscriptions, and backend server infrastructure',
      'Adaptive Hardware Model Switching: SmolLM2-135M for mobile phones and Qwen2.5-0.5B for desktop workstations',
      'IndexedDB Weight Caching: Subsequent session launches are instantaneous without re-downloading',
      'Context Retrieval System: Grounded answers based on structured company knowledge facts',
      'Defensive Output Filtering: Anti-repetition safeguards and token limit throttling'
    ],
    technologies: ['WebLLM', 'WebGPU', 'React', 'TypeScript', 'IndexedDB', 'Tailwind CSS'],
    illustrationGradient: 'from-[#7F00FF] via-[#B026FF] to-[#00F5D4]',
    demoUrl: '/assistant',
    docUrl: 'https://github.com/sanjeevan-code/web-AI',
    repoUrl: 'https://github.com/sanjeevan-code/web-AI'
  },
  {
    id: 'omniflow',
    slug: 'omniflow',
    name: 'OmniFlow Data Mapping Platform',
    tagline: 'Visual column transformation and automated batch schema validation engine.',
    category: 'Enterprise Data Tools',
    status: 'Available',
    shortDescription: 'An interactive enterprise tool for mapping unstructured CSV and tabular datasets into normalized database schemas with instant validation.',
    fullDescription: 'OmniFlow eliminates the friction of ingesting irregular partner data files. Users upload CSV files of any structure, map columns with an intuitive drag-and-drop visual interface, validate data types in real time, and export clean, normalized records with zero manual spreadsheet cleanup.',
    features: [
      'Visual Column Mapper: Intuitive linking between source headers and destination schema',
      'Real-Time Validation Engine: Immediate detection of malformed emails, numbers, and dates',
      'High-Throughput Batch Processing: Handles large multi-megabyte CSV files smoothly in the client',
      'Custom Transformation Rules: String trimming, casing rules, and fallback defaults',
      'Instant Schema Export: Direct JSON and SQL insert script generation'
    ],
    technologies: ['React', 'TypeScript', 'Web Workers', 'Firebase', 'Tailwind CSS'],
    illustrationGradient: 'from-[#7F00FF] via-[#FF007A] to-[#7F00FF]',
    demoUrl: 'https://omniflow-8665a.web.app/'
  },
  {
    id: 'apexon-sentinel',
    slug: 'apexon-sentinel',
    name: 'Apexon API Sentinel',
    tagline: 'Visual Studio Code extension for streamlined API endpoint discovery and verification.',
    category: 'Developer Tools',
    status: 'Available',
    shortDescription: 'A lightweight developer productivity extension built directly inside VS Code for rapid API testing and request lifecycle inspection.',
    fullDescription: 'Apexon Sentinel integrates directly into the developer workflow inside Visual Studio Code. Rather than switching between heavy third-party desktop apps, engineers can test endpoints, inspect headers, and assert payload responses directly in their code editor containers.',
    features: [
      'Native VS Code Integration: Zero context switching from code editor to testing tool',
      'Instant Endpoint Probing: Quick HTTP request composer with header management',
      'Response Time Telemetry: Millisecond latency diagnostics and status inspection',
      'Workspace Environment Variables: Seamless switching between local, staging, and prod hosts'
    ],
    technologies: ['TypeScript', 'VS Code Extension API', 'Node.js', 'REST Client'],
    illustrationGradient: 'from-[#FF007A] via-[#7F00FF] to-[#00F5D4]',
    demoUrl: 'https://open-vsx.org/extension/sanjeevan43/apexon',
    repoUrl: 'https://open-vsx.org/extension/sanjeevan43/apexon'
  },
  {
    id: 'transitsync-suite',
    slug: 'transitsync-suite',
    name: 'TransitSync Telemetry Engine',
    tagline: 'High-frequency vehicle telemetry ingestion and automated geofence event dispatch engine.',
    category: 'Mobile & IoT Systems',
    status: 'In Development',
    shortDescription: 'A synchronized telemetry engine engineered for high-frequency GPS coordinate sync, geofencing boundary alerts, and fleet routing telemetry.',
    fullDescription: 'TransitSync provides robust mobile telemetry infrastructure with sub-second GPS coordinate sync, geofencing boundary alerts, and event notification pipelines designed to scale reliably across distributed vehicle fleets.',
    features: [
      'Sub-Second Telemetry Sync: High-frequency GPS updates over lightweight real-time channels',
      'Geofenced Proximity Alerts: Automatic notifications as vehicles approach boundary polygons',
      'Driver Telemetry Dashboard: Turn-by-turn route adherence and status tracking',
      'Real-Time Companion Streams: Live map visualization and real-time telemetry analytics'
    ],
    technologies: ['Swift', 'SwiftUI', 'Firebase Realtime DB', 'CoreLocation', 'Python Backend'],
    illustrationGradient: 'from-[#00F5D4] via-[#7F00FF] to-[#FF007A]'
  },
  {
    id: 'neuraledge-studio',
    slug: 'neuraledge-studio',
    name: 'NeuralEdge Studio',
    tagline: 'Browser-native visual workflow builder for local AI agents and client-side RAG pipelines.',
    category: 'AI & Machine Learning',
    status: 'Concept',
    shortDescription: 'An exploratory visual node canvas for connecting browser-local LLM models with client document embeddings and custom tool calling.',
    fullDescription: 'NeuralEdge Studio explores the future of decentralized AI development. It provides an interactive node canvas where creators can assemble local AI workflows, ingest markdown and PDF documents into local vector databases, and test autonomous browser agents without backend servers.',
    features: [
      'Visual Node Canvas: Drag-and-drop orchestration of LLM prompt pipelines',
      'Local Vector Embedding: Private document chunking and client-side vector search',
      'Hardware Budget Gauge: Real-time monitoring of browser memory and GPU allocation',
      'One-Click Export: Bundles complete interactive agents as reusable React components'
    ],
    technologies: ['React', 'WebLLM', 'Three.js', 'WebGPU', 'IndexedDB Vector DB'],
    illustrationGradient: 'from-[#7F00FF] via-[#FF007A] to-[#00F5D4]'
  }
];
