import { InsightArticle } from '../data/insightsAndFaq';
import { DedicatedServiceSpec } from '../data/serviceDetails';
import { ProductItem, ProjectItem } from '../types';

export const SITE_ORIGIN = (import.meta.env.VITE_SITE_URL || 'https://yazhven-f7ec8.web.app').replace(/\/+$/, '');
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

export interface EcommerceProductSeoInput {
  name: string;
  description: string;
  slug: string;
  category: string;
  image?: string;
  sku?: string;
  brandName?: string;
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder' | 'Discontinued';
  price?: string | number;
  priceCurrency?: string;
  pathPrefix?: string;
}

export interface EcommerceCategorySeoInput {
  name: string;
  description: string;
  path: string;
  items?: { name: string; path: string }[];
}

export function mapAvailabilityToSchemaUrl(
  availability?: EcommerceProductSeoInput['availability'],
): string {
  switch (availability) {
    case 'PreOrder':
      return 'https://schema.org/PreOrder';
    case 'OutOfStock':
      return 'https://schema.org/OutOfStock';
    case 'Discontinued':
      return 'https://schema.org/Discontinued';
    default:
      return 'https://schema.org/InStock';
  }
}

export function buildPersonSchema(person: {
  name: string;
  jobTitle: string;
  description: string;
  sameAs?: string[];
  path?: string;
}): Record<string, unknown> {
  return {
    '@type': 'Person',
    name: person.name,
    jobTitle: person.jobTitle,
    description: person.description,
    url: person.path ? toAbsoluteUrl(person.path) : `${SITE_ORIGIN}/team`,
    worksFor: { '@id': ORGANIZATION_ID },
    ...(person.sameAs && person.sameAs.length > 0 ? { sameAs: person.sameAs } : {}),
  };
}

export function buildCategoryCollectionSchema(
  input: EcommerceCategorySeoInput,
): Record<string, unknown>[] {
  const url = toAbsoluteUrl(input.path);
  return [
    buildBreadcrumbSchema([{ name: input.name, path: input.path }]),
    {
      '@type': 'CollectionPage',
      '@id': `${url}#collection`,
      url,
      name: input.name,
      description: input.description,
      isPartOf: { '@id': WEBSITE_ID },
      ...(input.items && input.items.length > 0
        ? {
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: input.items.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: item.name,
                url: toAbsoluteUrl(item.path),
              })),
            },
          }
        : {}),
    },
  ];
}

export function buildEcommerceProductSchemas(
  input: EcommerceProductSeoInput,
): Record<string, unknown>[] {
  const basePrefix = (input.pathPrefix ?? '/products').replace(/\/+$/, '');
  const path = `${basePrefix}/${input.slug}`;
  const url = toAbsoluteUrl(path);
  const imageUrl = input.image
    ? /^https?:\/\//i.test(input.image)
      ? input.image
      : toAbsoluteUrl(input.image)
    : `${SITE_ORIGIN}/logo/yazhven-logo.png`;

  const offer: Record<string, unknown> | undefined =
    input.price !== undefined && input.priceCurrency
      ? {
          '@type': 'Offer',
          url,
          priceCurrency: input.priceCurrency,
          price: String(input.price),
          availability: mapAvailabilityToSchemaUrl(input.availability),
          seller: { '@id': ORGANIZATION_ID },
        }
      : input.availability
      ? {
          '@type': 'Offer',
          url,
          availability: mapAvailabilityToSchemaUrl(input.availability),
          seller: { '@id': ORGANIZATION_ID },
        }
      : undefined;

  return [
    buildBreadcrumbSchema([
      { name: 'Products', path: basePrefix || '/products' },
      { name: input.name, path },
    ]),
    {
      '@type': 'Product',
      '@id': `${url}#product`,
      name: input.name,
      description: input.description,
      category: input.category,
      image: [imageUrl],
      url,
      brand: {
        '@type': 'Brand',
        name: input.brandName ?? 'Yazhven Technologies',
      },
      ...(input.sku ? { sku: input.sku } : {}),
      ...(offer ? { offers: offer } : {}),
    },
  ];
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

  return schemas;
}

export function buildLocationServiceSchemas(location: {
  slug: string;
  city: string;
  state: string;
  seoTitle: string;
  seoDescription: string;
  targetKeyword: string;
}): Record<string, unknown>[] {
  const path = `/${location.slug}`;
  const url = toAbsoluteUrl(path);
  return [
    buildBreadcrumbSchema([
      { name: 'Services Across India', path: '/services' },
      { name: `${location.city}, ${location.state}`, path },
    ]),
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: location.targetKeyword,
      serviceType: location.targetKeyword,
      description: location.seoDescription,
      url,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: [
        { '@type': 'City', name: location.city },
        { '@type': 'State', name: location.state },
        { '@type': 'Country', name: 'India' },
      ],
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${SITE_ORIGIN}/contact`,
      },
    },
  ];
}

export function buildProductSchemas(product: ProductItem): Record<string, unknown>[] {
  const path = `/products/${product.slug}`;
  const url = toAbsoluteUrl(path);
  const availability =
    product.status === 'In Development'
      ? 'PreOrder'
      : product.status === 'Available'
      ? 'InStock'
      : undefined;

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
    {
      '@type': 'Product',
      '@id': `${url}#product`,
      name: product.name,
      category: product.category,
      description: product.shortDescription,
      image: [`${SITE_ORIGIN}/logo/yazhven-logo.png`],
      url,
      brand: { '@type': 'Brand', name: 'Yazhven Technologies' },
      ...(availability
        ? {
            offers: {
              '@type': 'Offer',
              url,
              availability: mapAvailabilityToSchemaUrl(availability),
              seller: { '@id': ORGANIZATION_ID },
            },
          }
        : {}),
    },
  ];
}

export function buildCaseStudySchemas(
  project: ProjectItem,
  imagePath?: string,
): Record<string, unknown>[] {
  const path = `/work/${project.slug}`;
  const url = toAbsoluteUrl(path);
  const imageUrl = imagePath ? toAbsoluteUrl(imagePath) : `${SITE_ORIGIN}/images/projects/${project.id}.jpg`;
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
      image: imageUrl,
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
        dateModified: article.updatedAt ?? article.publishedAt,
        articleSection: article.category,
        url: toAbsoluteUrl(`/blog/${article.slug}`),
        author: {
          '@type': 'Person',
          name: article.author?.name ?? 'Sanjeeva Moorthy M',
          url: `${SITE_ORIGIN}/team`,
        },
        publisher: { '@id': ORGANIZATION_ID },
      })),
    },
  ];
}

export function buildBlogArticleSchemas(article: InsightArticle): Record<string, unknown>[] {
  const path = `/blog/${article.slug}`;
  const url = toAbsoluteUrl(path);
  const imageUrl = article.featuredImage
    ? toAbsoluteUrl(article.featuredImage)
    : `${SITE_ORIGIN}/logo/yazhven-logo.png`;

  return [
    buildBreadcrumbSchema([
      { name: 'Blog & Insights', path: '/blog' },
      { name: article.title, path },
    ]),
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: article.title,
      description: article.metaDescription ?? article.excerpt,
      image: imageUrl,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt ?? article.publishedAt,
      articleSection: article.pillar ?? article.category,
      keywords: [article.targetKeyword, ...(article.secondaryKeywords ?? [])]
        .filter(Boolean)
        .join(', '),
      inLanguage: 'en-IN',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
      url,
      author: {
        '@type': 'Person',
        name: article.author?.name ?? 'Sanjeeva Moorthy M',
        jobTitle: article.author?.role ?? 'Founder & Lead Software Architect',
        url: `${SITE_ORIGIN}/team`,
        worksFor: { '@id': ORGANIZATION_ID },
      },
      publisher: { '@id': ORGANIZATION_ID },
    },
  ];
}

export function buildPricingSchemas(): Record<string, unknown>[] {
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
  ];
}
