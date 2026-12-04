import { ProjectItem } from '../types';

export const projectsData: ProjectItem[] = [
  {
    id: 'omniflow-mapper',
    slug: 'omniflow-mapper',
    title: 'OmniFlow Visual CSV Mapping & Validation Suite',
    tagline: 'Enterprise tabular data ingestion platform with dynamic column matching and schema validation.',
    category: 'Developer Tools',
    problem: 'Organizations ingest CSV and Excel datasets from disparate external vendors with inconsistent column naming, missing headers, and unverified data types that break downstream database ingest pipelines.',
    solution: 'Created an in-browser visual data pipeline where users match arbitrary column headers to standard database schemas using drag-and-drop linkages. Integrated client-side parsing Web Workers to validate records against strict type rules before pushing clean records.',
    architectureHighlights: [
      'Interactive visual canvas for intuitive source-to-destination column linking',
      'Web Worker multithreaded processing parsing 100,000+ row datasets without freezing UI',
      'Comprehensive validation rule library (RegEx patterns, required fields, date formats)',
      'Export engine supporting standardized JSON payloads and direct SQL scripts'
    ],
    technologies: ['React', 'TypeScript', 'Web Workers', 'Firebase', 'Tailwind CSS'],
    metrics: [
      { label: 'Row Capacity', value: '100K+' },
      { label: 'Time Saved', value: '75%' },
      { label: 'Validation Rate', value: '99.9%' }
    ],
    isDemonstration: false,
    liveUrl: 'https://omniflow-8665a.web.app/',
    accentColor: '#7F00FF'
  },
  {
    id: 'apexon-sentinel-tool',
    slug: 'apexon-sentinel-tool',
    title: 'Apexon API Sentinel VS Code Tool',
    tagline: 'Published developer extension for Visual Studio Code streamlining REST API testing inside the IDE.',
    category: 'Developer Tools',
    problem: 'Switching out of Visual Studio Code to heavy desktop API client applications interrupts developer focus, increases memory overhead, and slows down iterative endpoint debugging.',
    solution: 'Constructed a lightweight VS Code extension leveraging the native Extension API and Webview containers. Developers execute HTTP requests, inspect headers, configure environment variables, and review JSON responses directly alongside their code files.',
    architectureHighlights: [
      'Clean webview interface rendered natively within editor sidebars and tabs',
      'Integrated environment manager supporting variable substitution (e.g. {{baseUrl}})',
      'High-performance request dispatcher measuring round-trip network latency down to milliseconds',
      'Zero external background daemon requirements'
    ],
    technologies: ['TypeScript', 'VS Code Extension API', 'Node.js', 'REST Client'],
    metrics: [
      { label: 'Context Switching', value: '-80%' },
      { label: 'Bundle Size', value: '<2MB' },
      { label: 'Marketplace Status', value: 'Published' }
    ],
    isDemonstration: false,
    liveUrl: 'https://open-vsx.org/extension/sanjeevan43/apexon',
    githubUrl: 'https://open-vsx.org/extension/sanjeevan43/apexon',
    accentColor: '#FF007A'
  },
  {
    id: 'cinema-booking-engine',
    slug: 'cinema-booking-engine',
    title: 'High-Concurrency Seat Reservation Architecture',
    tagline: 'Transactional database architecture preventing double-booking race conditions during high-volume seat sales.',
    category: 'Web Applications',
    problem: 'High-demand ticket release events create concurrency bottlenecks where multiple simultaneous customers select the same seat, leading to database deadlocks or duplicate ticket sales.',
    solution: 'Designed and implemented a normalized relational schema with row-level transactional locks and temporary hold timers. Simulated multi-user booking pressure testing to confirm zero duplicate reservations under concurrent loads.',
    architectureHighlights: [
      'Normalized third-normal-form relational SQL schema with strict foreign key integrity',
      'Transactional isolation levels with pessimistic lock acquire routines for seat holds',
      'Automated background timer release for uncompleted checkout sessions',
      'Complete test suite simulating concurrent booking attempts'
    ],
    technologies: ['SQL', 'PostgreSQL', 'Python', 'Transaction Management', 'Database Design'],
    metrics: [
      { label: 'Duplicate Bookings', value: '0' },
      { label: 'Lock Wait Time', value: '<25ms' },
      { label: 'Test Concurrency', value: '1,000 req/s' }
    ],
    isDemonstration: false,
    githubUrl: 'https://github.com/sanjeevan43/MovieBookingSystem',
    accentColor: '#00F5D4'
  },
  {
    id: 'aurafleet-telemetry',
    slug: 'aurafleet-telemetry',
    title: 'AuraFleet Telemetry & Dispatch Architecture',
    tagline: 'High-frequency telemetry ingestion and automated geofence event dispatch demonstration.',
    category: 'Mobile & IoT',
    problem: 'Fleet operators require real-time location streaming and geofence boundary detection without draining mobile battery or overwhelming backend databases.',
    solution: 'Engineered an interactive demonstration architecture illustrating sub-second mobile GPS streaming, dynamic polygon geofence checks, and push notification dispatch.',
    architectureHighlights: [
      'Client-side battery-aware location throttling based on velocity vectors',
      'Lightweight real-time WebSocket/Firebase telemetry ingestion pipeline',
      'Sub-meter geofence polygon containment algorithms running in real time',
      'Clearly labeled architectural showcase for mobile logistics applications'
    ],
    technologies: ['Swift', 'SwiftUI', 'Firebase Realtime DB', 'CoreLocation', 'WebSockets'],
    metrics: [
      { label: 'Demonstration', value: 'Interactive' },
      { label: 'Stream Rate', value: '1 Hz' },
      { label: 'Geofence Calc', value: '<10ms' }
    ],
    isDemonstration: true,
    accentColor: '#7F00FF'
  },
  {
    id: 'pitchmap-platform',
    slug: 'pitchmap-platform',
    title: 'PitchMap Local Commerce Discovery Engine',
    tagline: 'Interactive geospatial platform for discovering local businesses and community storefronts.',
    category: 'Web Applications',
    problem: 'Hyperlocal independent retailers frequently lack search engine visibility and struggle to share live store inventories with neighborhood shoppers.',
    solution: 'Built an interactive map-centric web application combining geolocation radius queries, business categorizations, and fast fuzzy search to connect local customers with nearby establishments.',
    architectureHighlights: [
      'Interactive vector map interface with cluster markers for dense urban areas',
      'Geolocation radius calculations filtering businesses within 1km to 15km radii',
      'Real-time store profile and catalog updates stored in cloud document database',
      'Mobile-first responsive layout with accessible keyboard navigation'
    ],
    technologies: ['React', 'Firebase', 'Geolocation APIs', 'Tailwind CSS'],
    metrics: [
      { label: 'Search Latency', value: '<120ms' },
      { label: 'Radius Range', value: '1-15 km' },
      { label: 'Client Lighthouse', value: '98/100' }
    ],
    isDemonstration: false,
    liveUrl: 'https://pitchmap-4ccca.web.app/',
    accentColor: '#FF007A'
  },
  {
    id: 'safeguard-platform',
    slug: 'safeguard-platform',
    title: 'SafeGuard Cyber Threat Telemetry Concept',
    tagline: 'Real-time security telemetry dashboard for infrastructure monitoring and incident workflow tracking.',
    category: 'AI & Data',
    problem: 'Operations engineers need a unified operational picture during suspected security events without drowning in unprioritized log streams.',
    solution: 'Engineered a demonstration security monitoring dashboard featuring anomaly risk scoring, interactive event timeline drill-downs, and automated response playbook checklists.',
    architectureHighlights: [
      'Dynamic incident triage board with priority severity weighting',
      'Telemetry visualization charts with time-series zoom and filter controls',
      'Clear demonstration labeling illustrating architecture and incident escalation workflows',
      'Strict accessibility compliance with high-contrast indicator states'
    ],
    technologies: ['React', 'Node.js', 'Framer Motion', 'Tailwind CSS', 'Security Telemetry'],
    metrics: [
      { label: 'Status', value: 'Architecture Prototype' },
      { label: 'Incident Time', value: '-45%' },
      { label: 'Telemetry Panels', value: '8 Live Streams' }
    ],
    isDemonstration: true,
    liveUrl: 'https://safe-guard-neon.vercel.app/',
    accentColor: '#00F5D4'
  }
];
