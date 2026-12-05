export interface LocationFaqItem {
  question: string;
  answer: string;
}

export interface LocationLandingSpec {
  slug: string;
  city: string;
  state: string;
  regionLabel: string;
  targetKeyword: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  localContext: string;
  deliveryModel: string;
  priorityIndustries: string[];
  localChallenges: { problem: string; solution: string }[];
  featuredServiceSlugs: string[];
  featuredProjectSlugs: string[];
  nearbyHubs: string[];
  faqs: LocationFaqItem[];
}

export const locationLandingsData: LocationLandingSpec[] = [
  {
    slug: 'software-development-company-chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    regionLabel: 'Tamil Nadu Capital & SaaS Hub',
    targetKeyword: 'Software Development Company in Chennai',
    seoTitle: 'Chennai Software Development Company',
    seoDescription:
      'Custom software, SaaS web apps, mobile apps, and fast business websites for companies in Chennai, Tamil Nadu—engineered by Yazhven Technologies.',
    heroHeadline: 'Software & Website Development for Chennai Businesses',
    heroSubheadline:
      'Custom web applications, SaaS platforms, business websites from ₹6,000, and privacy-first AI systems delivered remotely with direct Tamil Nadu engineering collaboration.',
    localContext:
      'Chennai combines established manufacturing along Ambattur and Sriperumbudur, OMR IT & SaaS companies, retail groups in T. Nagar, and logistics along the port corridor. Organizations in Chennai often need scalable React/Node.js portals and clean data workflows without enterprise agency overhead.',
    deliveryModel:
      'Headquartered in Tamil Nadu, India, Yazhven Technologies collaborates directly with Chennai founders, SMEs, and enterprise product teams via IST sprint check-ins, shared staging environments, and complete source-code handover.',
    priorityIndustries: [
      'SaaS & IT Services along OMR & Guindy',
      'Automobile & Industrial Manufacturing (Ambattur & Oragadam)',
      'Healthcare Clinics & Diagnostic Portals',
      'Retail Chains, Showrooms & B2B Distributors',
    ],
    localChallenges: [
      {
        problem: 'Legacy ERP spreadsheets & siloed branch reporting across Chennai distributors',
        solution: 'Custom TypeScript & PostgreSQL business portals with live multi-branch stock, GST billing, and validated CSV ingestion.',
      },
      {
        problem: 'Slow brochure templates losing local Google Search traffic on mobile networks',
        solution: 'Mobile-first React websites engineered cleanly for Core Web Vitals, Chennai local search schema, and instant enquiry capture.',
      },
    ],
    featuredServiceSlugs: [
      'custom-software-development',
      'web-application-development',
      'website-development',
      'ai-automation-solutions',
    ],
    featuredProjectSlugs: ['omniflow-mapper', 'cinema-booking-engine'],
    nearbyHubs: ['Vellore', 'Sriperumbudur', 'Tiruchirappalli', 'Madurai'],
    faqs: [
      {
        question: 'Does Yazhven Technologies work with businesses across Chennai?',
        answer:
          'Yes. Based in Tamil Nadu, we serve clients across Chennai (OMR, Guindy, Anna Nagar, Ambattur, and Tambaram) remotely with direct engineer communication in English and Tamil.',
      },
      {
        question: 'What is the starting cost for a business website or web app for a Chennai company?',
        answer:
          'Responsive business websites start at ₹6,000 (Basic), ₹15,000 (Professional), and ₹25,000 (Premium). Custom web applications start at ₹15,000 based on workflow scope.',
      },
    ],
  },
  {
    slug: 'web-development-company-coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    regionLabel: 'Western Tamil Nadu Industrial & IT Belt',
    targetKeyword: 'Web Development Company in Coimbatore',
    seoTitle: 'Coimbatore Web Development Company',
    seoDescription:
      'Responsive websites, custom ERP software, e-commerce stores, and SaaS portals for Coimbatore, Tiruppur, Erode, and Salem businesses.',
    heroHeadline: 'Web & Custom Software Engineering for Coimbatore',
    heroSubheadline:
      'Purpose-built industrial portals, export catalog websites, e-commerce systems, and workflow automation tailored for Coimbatore and the Kongu manufacturing belt.',
    localContext:
      'Coimbatore drives precision engineering, foundries, pump manufacturing, apparel exports across neighboring Tiruppur, textile hubs in Erode, and rapidly growing SaaS startups across Peelamedu and Saravanampatti. These teams need dependable software that streamlines export orders, dealer portals, and lead generation.',
    deliveryModel:
      'Operating from Tamil Nadu, Yazhven Technologies delivers remote full-stack engineering across Coimbatore, Tiruppur, Erode, and Salem with transparent milestone billing and zero unnecessary retainers.',
    priorityIndustries: [
      'Precision Engineering, Pumps & Machine Tools',
      'Textiles, Knitwear & Apparel Exporters (Coimbatore & Tiruppur)',
      'Educational Institutions & Training Academies',
      'Growing Regional Retail & Healthcare Providers',
    ],
    localChallenges: [
      {
        problem: 'Static outdated company sites failing to showcase industrial catalogs to domestic & global buyers',
        solution: 'Fast technical catalog websites with product filters, WhatsApp/enquiry routing, and structured B2B SEO.',
      },
      {
        problem: 'Manual Excel tracking of textile batches, dealer pricing, and job-work schedules',
        solution: 'Custom inventory, order-tracking, and validation web applications built for fast adoption on desktop and tablet.',
      },
    ],
    featuredServiceSlugs: [
      'website-development',
      'custom-software-development',
      'ecommerce-development',
      'web-application-development',
    ],
    featuredProjectSlugs: ['omniflow-mapper', 'pitchmap-platform'],
    nearbyHubs: ['Tiruppur', 'Erode', 'Salem', 'Madurai'],
    faqs: [
      {
        question: 'Can you build export catalog or dealer portal websites for Coimbatore and Tiruppur manufacturers?',
        answer:
          'Yes. We build fast product showcase websites, dealer order portals, and custom inventory software tailored to manufacturing and export workflows.',
      },
      {
        question: 'Do we own our domain, hosting, and source code after delivery?',
        answer:
          'Yes. Clients retain 100% ownership of domains, hosting accounts, repositories, and custom business data.',
      },
    ],
  },
  {
    slug: 'website-development-company-bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    regionLabel: 'India Startup, SaaS & AI Hub',
    targetKeyword: 'Website Development Company in Bengaluru',
    seoTitle: 'Bengaluru Website Development Studio',
    seoDescription:
      'High-speed startup websites, interactive 3D React/Three.js launches, SaaS web apps, and WebGPU browser AI for Bengaluru companies.',
    heroHeadline: 'Startup Websites, SaaS & AI Systems for Bengaluru',
    heroSubheadline:
      'Conversion-focused product websites, scalable React/TypeScript SaaS MVPs, interactive 3D showcases, and zero-API-cost WebGPU AI assistants built for fast-moving teams.',
    localContext:
      'Bengaluru founders and product engineering teams in Koramangala, Indiranagar, HSR Layout, and Whitefield operate in high-expectation markets where landing-page speed, product storytelling, and clean MVP execution separate funded launches from forgotten templates.',
    deliveryModel:
      'Yazhven Technologies pairs senior full-stack and 3D web engineers from Tamil Nadu with Bengaluru startups over agile weekly sprints, TypeScript PRs, and live staging links.',
    priorityIndustries: [
      'Seed & Series-A SaaS Startups',
      'AI Tooling & Developer Platforms',
      'FinTech & Concurrency-Critical Consumer Apps',
      'D2C Brands & Interactive Product Launches',
    ],
    localChallenges: [
      {
        problem: 'Generic SaaS templates looking identical to competitors and hurting product credibility',
        solution: 'Bespoke React + Framer Motion + Three.js/Spline product launch sites engineered for fast LCP and sharp storytelling.',
      },
      {
        problem: 'Mounting OpenAI/cloud inference token bills during early AI product validation',
        solution: 'Client-side WebGPU/WebLLM assistants and hybrid retrieval flows that eliminate recurring per-token server costs.',
      },
    ],
    featuredServiceSlugs: [
      'website-development',
      'web-application-development',
      'ui-ux-design',
      'ai-automation-solutions',
    ],
    featuredProjectSlugs: ['apexon-sentinel-tool', 'cinema-booking-engine'],
    nearbyHubs: ['Hosur', 'Mysuru', 'Mangaluru', 'Hyderabad'],
    faqs: [
      {
        question: 'Can Yazhven Technologies help Bengaluru startups build both their launch website and SaaS MVP?',
        answer:
          'Yes. We architect cohesive launch websites, interactive 3D product demos, and React/Node.js/PostgreSQL SaaS applications with clean TypeScript codebases ready for in-house teams to extend.',
      },
      {
        question: 'How fast can a startup launch website be delivered?',
        answer:
          'Focused launch and marketing websites typically ship in 2–4 weeks, with custom web applications scheduled across clear 4–12 week milestones.',
      },
    ],
  },
  {
    slug: 'app-development-company-hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    regionLabel: 'Telangana Enterprise, Pharma & Mobile Hub',
    targetKeyword: 'App Development Company in Hyderabad',
    seoTitle: 'Hyderabad App Development Company',
    seoDescription:
      'Mobile app development, real-time field telemetry, web portals, and enterprise software for Hyderabad and Telangana organizations.',
    heroHeadline: 'Mobile & Full-Stack App Development for Hyderabad',
    heroSubheadline:
      'Resilient native iOS, cross-platform mobile apps, real-time GPS/field telemetry systems, and secure cloud APIs serving Hyderabad enterprises and growing ventures.',
    localContext:
      'Hyderabad spans global IT campuses across HITEC City and Gachibowli, pharmaceutical supply chains, healthcare networks, edtech platforms, and fast-growing mobility startups—all demanding reliable mobile apps that continue working cleanly even over patchy cellular coverage.',
    deliveryModel:
      'We serve Hyderabad clients remotely with structured architecture specs, offline-first mobile engineering, real-time Firebase/PostgreSQL backends, and automated Vitest verification.',
    priorityIndustries: [
      'Mobility, Fleet & Field-Service Telemetry',
      'Healthcare Networks & Appointment Platforms',
      'EdTech & Interactive Student Portals',
      'Enterprise Cloud Dashboards & API Integrations',
    ],
    localChallenges: [
      {
        problem: 'Field apps dropping GPS coordinates or failing bookings during network handoffs',
        solution: 'Encrypted offline persistence queues with automatic idempotent sync on reconnection.',
      },
      {
        problem: 'Fragmented customer portals across mobile and desktop teams',
        solution: 'Unified API contracts powering synchronized web admin dashboards and mobile companion apps.',
      },
    ],
    featuredServiceSlugs: [
      'mobile-application-development',
      'web-application-development',
      'cloud-deployment-solutions',
      'ui-ux-design',
    ],
    featuredProjectSlugs: ['aurafleet-telemetry', 'cinema-booking-engine'],
    nearbyHubs: ['Visakhapatnam', 'Bengaluru', 'Pune'],
    faqs: [
      {
        question: 'Do you build offline-capable mobile applications for field operations in Hyderabad?',
        answer:
          'Yes. Our TransitSync telemetry architecture demonstrates encrypted local queueing, sub-second real-time sync, and battery-conscious background tracking.',
      },
      {
        question: 'Can you integrate existing REST APIs or corporate authentication into a new mobile app?',
        answer:
          'Yes. We connect mobile frontends cleanly to existing Node.js, Python, PostgreSQL, or Firebase backends.',
      },
    ],
  },
  {
    slug: 'software-development-company-mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    regionLabel: 'India Financial, Commerce & Media Hub',
    targetKeyword: 'Software Development Company in Mumbai',
    seoTitle: 'Mumbai Software Development Company',
    seoDescription:
      'High-concurrency booking engines, e-commerce websites, custom enterprise portals, and web apps for Mumbai & Pune businesses.',
    heroHeadline: 'Enterprise Web & Software Engineering for Mumbai',
    heroSubheadline:
      'High-concurrency transactional platforms, scalable e-commerce storefronts, fintech-grade dashboards, and corporate web platforms built for Mumbai & Pune companies.',
    localContext:
      'From Mumbai financial and D2C commerce teams in BKC, Lower Parel, and Andheri to automotive and SaaS engineering firms in Pune, Maharashtra businesses require rock-solid transaction integrity, fast mobile checkouts, and crisp digital brand trust.',
    deliveryModel:
      'Yazhven Technologies delivers end-to-end engineering remotely from India in tight weekly sprints, transparent scope contracts, and strict TypeScript quality gates.',
    priorityIndustries: [
      'Financial Services & High-Concurrency Ticketing Systems',
      'D2C E-commerce & Multi-Storefront Retail',
      'Media, Hospitality & Venue Booking Brands',
      'Corporate Portals & SaaS Platforms (Mumbai & Pune)',
    ],
    localChallenges: [
      {
        problem: 'Race conditions and double bookings during peak ticket or flash-sale traffic',
        solution: 'Database-level row locks, idempotency keys, and atomic transaction pipelines proven under burst traffic.',
      },
      {
        problem: 'Heavy e-commerce themes slowing mobile conversions on 4G connections',
        solution: 'Streamlined responsive storefronts with WebP media, fast checkout UX, and payment gateway hooks.',
      },
    ],
    featuredServiceSlugs: [
      'ecommerce-development',
      'web-application-development',
      'custom-software-development',
      'website-maintenance-support',
    ],
    featuredProjectSlugs: ['cinema-booking-engine', 'safeguard-platform'],
    nearbyHubs: ['Pune', 'Ahmedabad', 'Delhi NCR'],
    faqs: [
      {
        question: 'Can you handle high-concurrency booking or e-commerce applications for Mumbai businesses?',
        answer:
          'Yes. Our Seat Reservation Engine architecture uses atomic database constraints and transactional locking specifically to prevent concurrent race conditions.',
      },
      {
        question: 'Do you support Razorpay, Stripe, and GST-ready invoice workflows?',
        answer:
          'Yes. We integrate Indian and international payment gateways alongside custom billing and order workflows.',
      },
    ],
  },
  {
    slug: 'website-development-company-hosur',
    city: 'Hosur',
    state: 'Tamil Nadu',
    regionLabel: 'Hosur–Krishnagiri–Bengaluru Industrial Corridor',
    targetKeyword: 'Website Development Company in Hosur',
    seoTitle: 'Hosur Website Developers & Software',
    seoDescription:
      'Affordable business websites from ₹6,000, custom billing software, and mobile apps for Hosur, Krishnagiri, Vellore, and Dharmapuri.',
    heroHeadline: 'Websites & Business Software for Hosur Businesses',
    heroSubheadline:
      'Fast, mobile-friendly websites starting at ₹6,000, industrial product catalogs, GST billing/inventory tools, and WhatsApp enquiry flows for Hosur & border Tamil Nadu SMEs.',
    localContext:
      'Sitting along the SIPCOT manufacturing hub connecting Tamil Nadu with Bengaluru, Hosur hosts automotive suppliers, EV component manufacturers, local clinics, educational institutes, retail showrooms, and emerging entrepreneurs who want trustworthy websites and practical software without metropolitan price inflation.',
    deliveryModel:
      'Based right in Tamil Nadu, Yazhven Technologies works seamlessly with Hosur and Krishnagiri businesses in English or Tamil with transparent fixed-tier website packages starting at ₹6,000.',
    priorityIndustries: [
      'SIPCOT Automotive & EV Component Suppliers',
      'Local Retail Shops, Showrooms & Service Businesses',
      'Schools, Colleges & Training Institutes',
      'Clinics, Real Estate & Construction Firms',
    ],
    localChallenges: [
      {
        problem: 'Local businesses relying only on social profiles and losing Google Search enquiries',
        solution: 'Affordable, SEO-structured websites starting at ₹6,000 with Google Maps link, WhatsApp integration, and enquiry forms.',
      },
      {
        problem: 'Manual paper or spreadsheet stock & dispatch tracking at small plants',
        solution: 'Clean browser-based inventory, quotation, and order dashboards accessible on both office PCs and owner phones.',
      },
    ],
    featuredServiceSlugs: [
      'website-development',
      'custom-software-development',
      'ecommerce-development',
      'website-maintenance-support',
    ],
    featuredProjectSlugs: ['pitchmap-platform', 'omniflow-mapper'],
    nearbyHubs: ['Bengaluru', 'Vellore', 'Salem', 'Karaikudi'],
    faqs: [
      {
        question: 'How affordable is a business website for a small shop or factory in Hosur?',
        answer:
          'Our Basic Website package starts at ₹6,000 (3–5 pages, mobile responsive, WhatsApp & enquiry form, basic SEO, and 15 days support).',
      },
      {
        question: 'Can we communicate in Tamil or English during the website build?',
        answer:
          'Yes. Our Tamil Nadu engineering team supports direct communication in both Tamil and English.',
      },
    ],
  },
  {
    slug: 'it-company-delhi',
    city: 'Delhi NCR',
    state: 'Delhi',
    regionLabel: 'Delhi, Noida & Gurugram Enterprise Corridor',
    targetKeyword: 'IT Company in Delhi NCR',
    seoTitle: 'IT Company in Delhi NCR & Software Dev',
    seoDescription:
      'Custom software, SaaS applications, mobile apps, and fast business websites for companies across Delhi, Noida, and Gurugram.',
    heroHeadline: 'Software & IT Engineering Services for Delhi NCR',
    heroSubheadline:
      'Custom web applications, enterprise workflow automation, business websites starting at ₹6,000, and private WebGPU AI solutions serving Delhi, Noida, and Gurugram.',
    localContext:
      'Enterprises, D2C brands, and B2B service firms across South Delhi, Connaught Place, Noida Sector 62, and Gurugram Cyber Hub regularly seek agile software partners who ship type-safe React/Node.js portals without bloated multi-layer retainers.',
    deliveryModel:
      'Headquartered in Tamil Nadu, India, Yazhven Technologies works seamlessly across Delhi NCR on unified IST hours with transparent milestone contracts, staging previews, and 100% client source-code ownership.',
    priorityIndustries: [
      'D2C Retail & E-Commerce Brands (Delhi & Gurugram)',
      'Enterprise Operations, CRM & GST Billing Portals (Noida)',
      'Education Tech, Coaching Academies & Content Portals',
      'B2B Consulting, Logistics & SaaS Startups',
    ],
    localChallenges: [
      {
        problem: 'Disjointed regional dealer & distributor reporting across North India hubs',
        solution: 'Unified React + PostgreSQL web portals with role-based permissions, batch CSV validation, and live order analytics.',
      },
      {
        problem: 'High agency quotes for clean launch websites and MVP dashboards',
        solution: 'Published fixed-tier website packages starting at ₹6,000 and milestone-scoped custom web apps from ₹15,000.',
      },
    ],
    featuredServiceSlugs: [
      'custom-software-development',
      'website-development',
      'web-application-development',
      'ecommerce-development',
    ],
    featuredProjectSlugs: ['omniflow-mapper', 'safeguard-platform'],
    nearbyHubs: ['Noida', 'Gurugram', 'Jaipur', 'Mumbai'],
    faqs: [
      {
        question: 'Does Yazhven Technologies operate directly on IST hours for Delhi NCR teams?',
        answer:
          'Yes. Our Tamil Nadu engineering studio operates Monday–Friday 9:00 AM–6:00 PM IST, matching Delhi, Noida, and Gurugram business hours for live demos and sprint reviews.',
      },
      {
        question: 'Can we start with a business website and later expand into a custom web application?',
        answer:
          'Yes. Because we build modular React and TypeScript architectures with 100% client code ownership, marketing sites expand smoothly into portals, CRMs, or e-commerce stores.',
      },
    ],
  },
];

export const indiaCoverageRegions = [
  {
    region: 'Tamil Nadu Core Hubs',
    cities: [
      'Chennai',
      'Coimbatore',
      'Hosur',
      'Madurai',
      'Salem',
      'Tiruchirappalli',
      'Erode',
      'Tiruppur',
      'Vellore',
      'Karaikudi',
    ],
  },
  {
    region: 'South & West India Tech Corridors',
    cities: [
      'Bengaluru',
      'Hyderabad',
      'Mumbai',
      'Pune',
      'Kochi',
      'Thiruvananthapuram',
      'Ahmedabad',
      'Visakhapatnam',
      'Mangaluru',
      'Mysuru',
    ],
  },
  {
    region: 'North & East India Enterprise Markets',
    cities: ['Delhi', 'Noida', 'Gurugram', 'Kolkata', 'Jaipur'],
  },
];
