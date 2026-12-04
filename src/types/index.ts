export type Role = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}

export interface ModelProgress {
  progress: number;
  text: string;
}

export type AIState = 'idle' | 'checking' | 'downloading' | 'loading' | 'ready' | 'error';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  capabilities: string[];
  deliverables: string[];
  technologies: string[];
}

export type ProductStatus = 'Available' | 'In Development' | 'Concept';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
  illustrationGradient: string;
  demoUrl?: string;
  docUrl?: string;
  repoUrl?: string;
}

export type ProjectCategory = 'Web Applications' | 'Mobile & IoT' | 'Developer Tools' | 'AI & Data';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  isDemonstration: boolean;
  liveUrl?: string;
  githubUrl?: string;
  accentColor: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budget?: string;
  message: string;
  privacyConsent: boolean;
  website?: string; // Honeypot field for bot spam protection
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  message?: string;
  privacyConsent?: string;
  website?: string;
}

export interface SubmissionResponse {
  success: boolean;
  mode?: 'delivered' | 'unconfigured_demo' | 'unavailable';
  message: string;
  error?: string;
  data?: any;
}
