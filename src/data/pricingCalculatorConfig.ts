export interface ReadyMadeWebsitePackage {
  id: string;
  tier: string;
  name: string;
  startingAt: string;
  priceRange: string;
  suitableFor: string;
  popular?: boolean;
  buttonLabel: string;
  includes: string[];
}

export interface CustomWebAppTier {
  id: string;
  name: string;
  priceRange: string;
  description: string;
  highlights: string[];
}

export interface CalculatorProjectType {
  id: string;
  name: string;
  basePrice: number;
  description: string;
}

export interface CalculatorFeature {
  id: string;
  label: string;
  description: string;
  price: number;
  priceSuffix?: string;
  hasQuantity?: boolean;
  unitLabel?: string;
  maxQuantity?: number;
}

export interface CalculatorCategory {
  id: string;
  stepLabel: string;
  title: string;
  description: string;
  features: CalculatorFeature[];
}

export interface MaintenanceOption {
  id: string;
  label: string;
  duration: string;
  price: number;
  badge?: string;
  description: string;
}

export interface OptionalServiceItem {
  service: string;
  priceLabel: string;
  note: string;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export const READY_MADE_WEBSITE_PACKAGES: ReadyMadeWebsitePackage[] = [
  {
    id: 'basic-website',
    tier: 'Basic',
    name: 'Basic Website',
    startingAt: 'Starting at ₹6,000',
    priceRange: '₹6,000–₹10,000',
    suitableFor: 'Ideal for small businesses, local shops, personal brands, and early startups.',
    buttonLabel: 'Get Started',
    includes: [
      '3–5 website pages',
      'Responsive website design',
      'Home page',
      'About page',
      'Services page',
      'Contact page',
      'WhatsApp integration',
      'Contact form',
      'Google Maps integration',
      'Basic SEO',
      'Social media links',
      'Website deployment',
      '15 days of support',
    ],
  },
  {
    id: 'professional-website',
    tier: 'Professional',
    name: 'Professional Website',
    startingAt: 'Starting at ₹15,000',
    priceRange: '₹15,000–₹20,000',
    suitableFor: 'Designed for growing businesses and established companies focused on conversions.',
    popular: true,
    buttonLabel: 'Choose Professional',
    includes: [
      '5–10 website pages',
      'Custom UI/UX design',
      'Fully responsive layout',
      'Smooth animations',
      'Contact and enquiry forms',
      'WhatsApp integration',
      'Google Maps integration',
      'Blog functionality',
      'SEO optimization',
      'Google Analytics integration',
      'Performance optimization',
      'Domain and hosting configuration',
      '30 days of support',
    ],
  },
  {
    id: 'premium-website',
    tier: 'Premium',
    name: 'Premium Website',
    startingAt: 'Starting at ₹25,000',
    priceRange: '₹25,000–₹30,000',
    suitableFor: 'Built for brands and organizations needing dynamic CMS, integrations, and polish.',
    buttonLabel: 'Choose Premium',
    includes: [
      '10–15 website pages',
      'Premium custom UI/UX',
      'Advanced animations',
      'CMS and dynamic content',
      'Blog management',
      'Advanced SEO',
      'Analytics integration',
      'Lead generation features',
      'One standard third-party API integration',
      'Performance optimization',
      'Security enhancements',
      'Website deployment',
      '45 days of support',
    ],
  },
];

export const CUSTOM_WEB_APP_PACKAGES: CustomWebAppTier[] = [
  {
    id: 'basic-webapp',
    name: 'Basic Web Application',
    priceRange: '₹15,000–₹20,000',
    description: 'For simple business applications and basic workflows.',
    highlights: ['Clean React/TypeScript frontend', 'Core CRUD workflows', 'Responsive mobile/desktop views'],
  },
  {
    id: 'professional-webapp',
    name: 'Professional Web Application',
    priceRange: '₹25,000–₹40,000',
    description: 'For applications requiring advanced functionality and integrations.',
    highlights: ['Database & API architecture', 'Role-based workflows', 'Third-party service integrations'],
  },
  {
    id: 'premium-webapp',
    name: 'Premium Web Application',
    priceRange: '₹50,000–₹80,000',
    description: 'For complex applications with dashboards, authentication and advanced business features.',
    highlights: ['Analytics & admin dashboards', 'Secure user authentication', 'Multi-module business logic'],
  },
  {
    id: 'enterprise-solutions',
    name: 'Enterprise Solutions',
    priceRange: 'Custom Quotation',
    description: 'For large-scale applications and specific business requirements.',
    highlights: ['Dedicated solution architecture', 'Custom SLAs & security audits', 'High-concurrency infrastructure'],
  },
];

export const CALCULATOR_PROJECT_TYPES: CalculatorProjectType[] = [
  {
    id: 'basic-business-website',
    name: 'Basic Business Website',
    basePrice: 6000,
    description: 'Core digital presence with essential Home, About, Services & Contact pages.',
  },
  {
    id: 'professional-business-website',
    name: 'Professional Business Website',
    basePrice: 15000,
    description: 'Multi-page brand website crafted for lead generation and growth.',
  },
  {
    id: 'ecommerce-website',
    name: 'E-commerce Website',
    basePrice: 20000,
    description: 'Online storefront foundation ready for product catalogs and checkout flows.',
  },
  {
    id: 'web-application',
    name: 'Web Application',
    basePrice: 15000,
    description: 'Interactive browser software tailored to operational business workflows.',
  },
  {
    id: 'custom-website',
    name: 'Custom Website',
    basePrice: 25000,
    description: 'Bespoke layout architecture with custom visual identity and interactions.',
  },
];

export const CALCULATOR_FEATURE_CATEGORIES: CalculatorCategory[] = [
  {
    id: 'pages-content',
    stepLabel: 'B',
    title: 'Pages and Content',
    description: 'Expand your sitemap with extra pages and structured content sections.',
    features: [
      {
        id: 'additional-page',
        label: 'Additional page',
        description: 'Custom responsive sub-page matching your site design system.',
        price: 1000,
        priceSuffix: 'per page',
        hasQuantity: true,
        unitLabel: 'page',
        maxQuantity: 25,
      },
      {
        id: 'landing-page',
        label: 'Landing page',
        description: 'Focused campaign or product conversion page.',
        price: 2000,
      },
      {
        id: 'blog-page',
        label: 'Blog page',
        description: 'Structured articles listing and reader view.',
        price: 2000,
      },
      {
        id: 'portfolio-section',
        label: 'Portfolio section',
        description: 'Project showcase layout with category filtering.',
        price: 1500,
      },
      {
        id: 'gallery-section',
        label: 'Gallery section',
        description: 'Responsive media grid for brand visuals and photos.',
        price: 1500,
      },
      {
        id: 'faq-section',
        label: 'FAQ section',
        description: 'Interactive expandable accordion for common visitor questions.',
        price: 500,
      },
    ],
  },
  {
    id: 'design-animations',
    stepLabel: 'C',
    title: 'Design and Animations',
    description: 'Elevate visual craft, motion choreography, and spatial depth.',
    features: [
      {
        id: 'custom-ui-ux',
        label: 'Custom UI/UX design',
        description: 'Tailored wireframes, visual hierarchy, and bespoke layout polish.',
        price: 3000,
      },
      {
        id: 'advanced-animations',
        label: 'Advanced animations',
        description: 'Fluid Framer Motion transitions and interactive UI states.',
        price: 3000,
      },
      {
        id: '3d-website-elements',
        label: '3D website elements',
        description: 'Interactive Three.js / WebGL visuals with mobile-safe fallbacks.',
        price: 5000,
      },
      {
        id: 'premium-responsive-design',
        label: 'Premium responsive design',
        description: 'Fine-tuned layouts across mobile, tablet, laptop, and wide monitors.',
        price: 2000,
      },
      {
        id: 'interactive-scrolling-animations',
        label: 'Interactive scrolling animations',
        description: 'Scroll-triggered reveals, parallax depth, and reading indicators.',
        price: 3000,
      },
      {
        id: 'custom-illustrations',
        label: 'Custom illustrations',
        description: 'Cohesive vector or brand graphic assets aligned to your palette.',
        price: 2000,
      },
    ],
  },
  {
    id: 'integrations',
    stepLabel: 'D',
    title: 'Integrations',
    description: 'Connect messaging, payments, analytics, and external APIs.',
    features: [
      {
        id: 'whatsapp-integration',
        label: 'WhatsApp integration',
        description: 'Direct pre-filled WhatsApp chat button for instant enquiries.',
        price: 500,
      },
      {
        id: 'contact-form',
        label: 'Contact form',
        description: 'Validated enquiry form with clean error handling and consent.',
        price: 500,
      },
      {
        id: 'google-maps-integration',
        label: 'Google Maps integration',
        description: 'Embedded interactive business location map.',
        price: 500,
      },
      {
        id: 'payment-gateway-integration',
        label: 'Payment gateway integration',
        description: 'Checkout connection for Razorpay, Stripe, or UPI webhooks.',
        price: 3000,
      },
      {
        id: 'third-party-api-integration',
        label: 'Third-party API integration',
        description: 'Custom API adapter for CRM, ERP, or external SaaS data.',
        price: 2000,
        priceSuffix: 'onwards',
      },
      {
        id: 'google-analytics',
        label: 'Google Analytics',
        description: 'Visitor traffic and event tracking instrumentation.',
        price: 500,
      },
      {
        id: 'email-notifications',
        label: 'Email notifications',
        description: 'Automated enquiry alerts routed to your business inbox.',
        price: 1000,
      },
    ],
  },
  {
    id: 'business-features',
    stepLabel: 'E',
    title: 'Business Features',
    description: 'Add operational consoles, authentication, content control, and workflows.',
    features: [
      {
        id: 'admin-dashboard',
        label: 'Admin dashboard',
        description: 'Centralized control panel for staff operations and metrics.',
        price: 5000,
      },
      {
        id: 'cms-integration',
        label: 'CMS integration',
        description: 'Manage pages, articles, and updates without editing code.',
        price: 3000,
      },
      {
        id: 'user-authentication',
        label: 'User authentication',
        description: 'Secure sign-up, login, and role-based session access.',
        price: 2000,
      },
      {
        id: 'product-management',
        label: 'Product management',
        description: 'Add, categorize, price, and update catalog inventory.',
        price: 3000,
      },
      {
        id: 'lead-management-system',
        label: 'Lead management system',
        description: 'Track incoming customer enquiries, stages, and follow-ups.',
        price: 3000,
      },
      {
        id: 'booking-system',
        label: 'Booking system',
        description: 'Appointment scheduling with conflict-free slot checks.',
        price: 4000,
      },
      {
        id: 'customer-management',
        label: 'Customer management',
        description: 'Structured client directory and service history views.',
        price: 3000,
      },
      {
        id: 'reports-analytics-dashboard',
        label: 'Reports and analytics dashboard',
        description: 'Visual summary charts and exportable operational reports.',
        price: 4000,
      },
    ],
  },
  {
    id: 'seo-performance',
    stepLabel: 'F',
    title: 'SEO and Performance',
    description: 'Strengthen search discoverability, speed, and security posture.',
    features: [
      {
        id: 'basic-seo',
        label: 'Basic SEO',
        description: 'Clean headings, meta titles, and search descriptions.',
        price: 1000,
      },
      {
        id: 'advanced-seo',
        label: 'Advanced SEO',
        description: 'Structured Schema.org markup, Open Graph, and canonical tags.',
        price: 3000,
      },
      {
        id: 'performance-optimization',
        label: 'Performance optimization',
        description: 'Code splitting, asset compression, and Core Web Vitals tuning.',
        price: 1500,
      },
      {
        id: 'security-enhancements',
        label: 'Security enhancements',
        description: 'Strict headers, input sanitization, and spam protection.',
        price: 2000,
      },
      {
        id: 'sitemap-indexing-setup',
        label: 'Sitemap and indexing setup',
        description: 'Automated sitemap.xml, robots.txt, and Search Console readiness.',
        price: 500,
      },
    ],
  },
];

export const CALCULATOR_MAINTENANCE_OPTIONS: MaintenanceOption[] = [
  {
    id: 'support-30-days',
    label: '30 days support',
    duration: '30 Days',
    price: 0,
    badge: 'Included',
    description: 'Post-launch handover bug fixes and deployment verification.',
  },
  {
    id: 'maintenance-3-months',
    label: '3 months maintenance',
    duration: '3 Months',
    price: 2000,
    description: 'Quarterly dependency updates, backups, and minor content edits.',
  },
  {
    id: 'maintenance-6-months',
    label: '6 months maintenance',
    duration: '6 Months',
    price: 4000,
    description: 'Extended updates, uptime checks, security patching, and content updates.',
  },
  {
    id: 'maintenance-1-year',
    label: '1 year maintenance',
    duration: '1 Year',
    price: 7000,
    description: 'Full-year peace of mind with priority bug resolution and backups.',
  },
];

export const OPTIONAL_DISCUSS_SERVICES: OptionalServiceItem[] = [
  {
    service: 'Domain registration',
    priceLabel: 'Contact for pricing',
    note: 'Registered under your business ownership with DNS configuration.',
  },
  {
    service: 'Hosting setup',
    priceLabel: 'Contact for pricing',
    note: 'Cloudflare, Vercel, Firebase Hosting, or VPS provisioning.',
  },
  {
    service: 'Website maintenance',
    priceLabel: '₹1,000/month',
    note: 'Ongoing monthly updates, security patches, backups, and monitoring.',
  },
  {
    service: 'Content writing',
    priceLabel: 'Contact for pricing',
    note: 'Structured service copy, landing page messaging, and product descriptions.',
  },
  {
    service: 'Website redesign',
    priceLabel: 'Contact for pricing',
    note: 'Modernizing outdated UI, mobile responsiveness, and page performance.',
  },
  {
    service: 'Technical consultation',
    priceLabel: 'Contact for pricing',
    note: 'Architecture review, database planning, or AI integration roadmap.',
  },
];

export const PRICING_FAQ_ITEMS: PricingFaqItem[] = [
  {
    question: 'What is included in the website development package?',
    answer:
      'Every ready-made website package includes responsive design across mobile, tablet, and desktop, core pages, WhatsApp and contact form integration, basic SEO setup, deployment, and a post-launch support window (15 to 45 days depending on the tier).',
  },
  {
    question: 'How long does website development take?',
    answer:
      'Basic websites typically launch in 1 to 2 weeks, Professional websites in 2 to 3 weeks, and Premium or custom web applications in 3 to 8 weeks depending on scope, content readiness, and integrations.',
  },
  {
    question: 'Do you provide domain and hosting?',
    answer:
      'We configure and deploy directly onto your domain and hosting accounts (such as Firebase Hosting, Vercel, Cloudflare, or a VPS) so you keep 100% ownership. Domain and third-party hosting charges are billed separately at actuals.',
  },
  {
    question: 'Can I request additional features?',
    answer:
      'Yes. You can either use the Build Your Own Digital Solution calculator above to pick exact features, or request custom add-ons anytime during discovery.',
  },
  {
    question: 'Is the pricing calculator amount final?',
    answer:
      'The calculator provides a transparent estimated cost based on standard requirements. Final pricing may vary depending on exact technical complexity, third-party APIs, and custom workflows, and will be confirmed in a written quotation.',
  },
  {
    question: 'Do you provide website maintenance?',
    answer:
      'Yes. Every website includes initial post-launch support, and you can select 3-month, 6-month, 1-year maintenance plans or our ₹1,000/month ongoing care option.',
  },
  {
    question: 'Can I upgrade my website later?',
    answer:
      'Yes. Because we engineer modular React and TypeScript architectures, you can add new pages, CMS capabilities, payment gateways, or AI workflows later without rebuilding from scratch.',
  },
  {
    question: 'Do you develop custom web applications?',
    answer:
      'Yes. Our custom web application packages (₹15,000 to ₹80,000+ and Enterprise Custom Quotation) cover dashboards, CRM tools, booking systems, authentication, and backend APIs.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept UPI, bank transfers (NEFT/IMPS/RTGS), and standard milestone invoices aligned to project kickoff and pre-launch sign-off.',
  },
  {
    question: 'How do I start my project?',
    answer:
      'Select a ready-made package or click Get My Custom Quote in the calculator to send your requirements directly through our contact form. Our team responds within one business day.',
  },
];

