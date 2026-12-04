export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  headline: string;
  shortBio: string;
  mission: string;
  vision: string;
  positioning: string;
  brandColors: {
    violet: string;
    magenta: string;
    cyan: string;
    canvas: string;
    bgAlt: string;
    surface: string;
    plum: string;
    darkPlum: string;
    muted: string;
  };
  contact: {
    email: string;
    enquiryPath: string;
    location: string;
    hours: string;
  };
  values: {
    title: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
}

export const companyData: CompanyInfo = {
  name: 'Yazhven Technologies',
  legalName: 'Yazhven Technologies',
  tagline: 'We build digital products with purpose.',
  headline: 'We build digital products with purpose.',
  shortBio:
    'Yazhven architecturally engineers high-performance web systems, native mobile platforms, and privacy-first in-browser AI applications running directly on client hardware.',
  mission:
    'To build resilient, intelligent software systems and digital products that eliminate operational friction and deliver client-side privacy without artificial limits.',
  vision:
    'A decentralized, high-performance future where intelligent applications run directly on client hardware with zero ongoing cloud extortion.',
  positioning:
    'Software engineering, enterprise web & mobile platforms, in-browser AI integration, digital products, and custom technology solutions.',
  brandColors: {
    violet: '#7F00FF',
    magenta: '#FF007A',
    cyan: '#00F5D4',
    canvas: '#FFFFFF',
    bgAlt: '#F8F4FF',
    surface: '#F1E8FF',
    plum: '#251538',
    darkPlum: '#241037',
    muted: '#6E607D',
  },
  contact: {
    email: 'contact@yazhven.com',
    enquiryPath: '/contact',
    location: 'Tamil Nadu, India (Serving Global Clients)',
    hours: 'Monday – Friday, 9:00 AM – 6:00 PM IST',
  },
  values: [
    {
      title: 'Engineering Rigor',
      description: 'Strict TypeScript typing, zero compile-debt, and verifiable performance benchmarks from commit one.',
    },
    {
      title: 'Privacy-First Intelligence',
      description: 'Pioneering browser-local AI inference using WebGPU to keep sensitive data strictly on user devices.',
    },
    {
      title: 'Truthful Architecture',
      description: 'Transparent communication, realistic capability reporting, and direct collaboration with senior engineers.',
    },
  ],
  process: [
    {
      step: '01',
      title: 'Discover',
      description: 'Deep architectural discovery, technical constraint analysis, device profiles, and system requirements.',
    },
    {
      step: '02',
      title: 'Design',
      description: 'Design tokens, user flows, database schemas, API contracts, and real-time state machine specifications.',
    },
    {
      step: '03',
      title: 'Engineer',
      description: 'Production coding in strict TypeScript, modular components, WebGL/WebGPU integration, and automated testing.',
    },
    {
      step: '04',
      title: 'Deliver',
      description: 'Automated CI/CD rollouts, edge performance profiling, security audits, and continuous maintenance.',
    },
  ],
};
