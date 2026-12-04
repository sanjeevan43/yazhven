import { InsightArticle } from '../data/insightsAndFaq';
import { DedicatedServiceSpec } from '../data/serviceDetails';
import { ProductItem, ProjectItem } from '../types';

export const SITE_ORIGIN = 'https://yazhven-f7ec8.web.app';
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

function toAbsoluteUrl(path: string): string {
  if (path === '/') return `${SITE_ORIGIN}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${clean.replace(/\/+$/, '')}`;
}

export function buildBreadcrumbSchema(items: BreadcrumbEntry[]): Record<string, unknown> {
  const trail: BreadcrumbEntry[] = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: toAbsoluteUrl(entry.path),
    })),
  };
}

export function buildWebPageSchema(params: {
  title: string;
  description: string;
  path: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ProfilePage';
}): Record<string, unknown> {
  const url = toAbsoluteUrl(params.path);
  return {
    '@type': params.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: params.title,
    description: params.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
  };
}

export function buildFaqSchema(items: FaqEntry[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildServiceSchemas(service: DedicatedServiceSpec): Record<string, unknown>[] {
  const path = `/services/${service.slug}`;
  const url = toAbsoluteUrl(path);
  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      { name: 'Services', path: '/services' },
      { name: service.shortTitle, path },
    ]),
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.seoDescription,
      url,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: ['Tamil Nadu', 'India', 'Worldwide'],
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${SITE_ORIGIN}/contact`,
      },
    },
  ];

  if (service.faqs.length > 0) {
    schemas.push(buildFaqSchema(service.faqs));
  }

  return schemas;
}

export function buildProductSchemas(product: ProductItem): Record<string, unknown>[] {
  const path = `/products/${product.slug}`;
  const url = toAbsoluteUrl(path);
  return [
    buildBreadcrumbSchema([
      { name: 'Products', path: '/products' },
      { name: product.name, path },
    ]),
    {
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: product.name,
      applicationCategory: product.category,
      operatingSystem: 'Web, Cross-Platform',
      description: product.shortDescription,
      url,
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      featureList: product.features,
    },
  ];
}

export function buildCaseStudySchemas(project: ProjectItem): Record<string, unknown>[] {
  const path = `/work/${project.slug}`;
  const url = toAbsoluteUrl(path);
  return [
    buildBreadcrumbSchema([
      { name: 'Work', path: '/work' },
      { name: project.title, path },
    ]),
    {
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: project.title,
      description: `${project.tagline} ${project.solution}`,
      url,
      articleSection: project.category,
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      keywords: project.technologies.join(', '),
    },
  ];
}

export function buildBlogSchemas(articles: InsightArticle[]): Record<string, unknown>[] {
  const url = toAbsoluteUrl('/blog');
  return [
    buildBreadcrumbSchema([{ name: 'Blog & Insights', path: '/blog' }]),
    {
      '@type': 'Blog',
      '@id': `${url}#blog`,
      url,
      name: 'Yazhven Technologies Engineering Blog & Insights',
      description:
        'Engineering guides, WebGPU AI tutorials, responsive 3D web techniques, and business digitalization insights.',
      publisher: { '@id': ORGANIZATION_ID },
      blogPost: articles.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        articleSection: article.category,
        url: `${url}#${article.slug}`,
        author: { '@id': ORGANIZATION_ID },
        publisher: { '@id': ORGANIZATION_ID },
      })),
    },
  ];
}

export function buildPricingSchemas(faqs: FaqEntry[]): Record<string, unknown>[] {
  const url = toAbsoluteUrl('/pricing');
  return [
    buildBreadcrumbSchema([{ name: 'Pricing', path: '/pricing' }]),
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Website & Software Pricing | Yazhven Technologies',
      description:
        'Website packages starting at ₹6,000, custom web apps from ₹15,000, and an interactive pricing calculator.',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: {
        '@type': 'OfferCatalog',
        name: 'Yazhven Technologies Website & Web Application Packages',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Basic Website Package',
            priceCurrency: 'INR',
            price: '6000',
            url,
          },
          {
            '@type': 'Offer',
            name: 'Professional Website Package',
            priceCurrency: 'INR',
            price: '15000',
            url,
          },
          {
            '@type': 'Offer',
            name: 'Premium Website Package',
            priceCurrency: 'INR',
            price: '25000',
            url,
          },
          {
            '@type': 'Offer',
            name: 'Basic Web Application Package',
            priceCurrency: 'INR',
            price: '15000',
            url,
          },
          {
            '@type': 'Offer',
            name: 'Ongoing Website Maintenance',
            priceCurrency: 'INR',
            price: '1000',
            url,
          },
        ],
      },
    },
    buildFaqSchema(faqs),
  ];
}
