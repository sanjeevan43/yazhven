import { useEffect } from 'react';

export const SITE_ORIGIN = 'https://yazhven-f7ec8.web.app';
const DEFAULT_SOCIAL_IMAGE = `${SITE_ORIGIN}/logo/yazhven-logo.png`;
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export interface PageMetaOptions {
  robots?: string;
  ogType?: 'website' | 'article' | 'product' | 'profile';
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export interface CapturedPageMeta {
  title: string;
  description: string;
  robots?: string;
  ogType?: string;
  structuredData?: Record<string, unknown>[];
}

let ssrMetaTarget: CapturedPageMeta | null = null;

export function setSsrMetaTarget(target: CapturedPageMeta | null) {
  ssrMetaTarget = target;
}

const BRAND_SUFFIX = ' | Yazhven Technologies';
const MAX_TITLE_LENGTH = 60;

export function formatSeoTitle(title: string): string {
  const clean = title.replace(/\s+/g, ' ').trim();
  const candidate = clean.includes('Yazhven Technologies') ? clean : `${clean}${BRAND_SUFFIX}`;
  if (candidate.length <= MAX_TITLE_LENGTH) return candidate;

  const maxPrefix = MAX_TITLE_LENGTH - BRAND_SUFFIX.length;
  const sliced = clean.slice(0, maxPrefix);
  const lastSpace = sliced.lastIndexOf(' ');
  const shortened = (lastSpace > 18 ? sliced.slice(0, lastSpace) : sliced).replace(/[\s&–-]+$/, '');
  return `${shortened}${BRAND_SUFFIX}`;
}

export function trimMetaDescription(text: string, maxLength = 140): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced}…`;
}

function normalizeSchemas(
  structuredData?: Record<string, unknown> | Record<string, unknown>[],
): Record<string, unknown>[] | undefined {
  if (!structuredData) return undefined;
  return Array.isArray(structuredData) ? structuredData : [structuredData];
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertPageSchemaScript(schemas?: Record<string, unknown>[]) {
  const existing = document.querySelector('script[data-page-schema="true"]');
  if (!schemas || schemas.length === 0) {
    if (existing) existing.remove();
    return;
  }

  const payload =
    schemas.length === 1
      ? { '@context': 'https://schema.org', ...schemas[0] }
      : { '@context': 'https://schema.org', '@graph': schemas };

  const scriptEl = existing ?? document.createElement('script');
  scriptEl.setAttribute('type', 'application/ld+json');
  scriptEl.setAttribute('data-page-schema', 'true');
  scriptEl.textContent = JSON.stringify(payload);
  if (!existing) {
    document.head.appendChild(scriptEl);
  }
}

function recordSsrMeta(title: string, description: string, options?: PageMetaOptions) {
  if (typeof window === 'undefined' && ssrMetaTarget) {
    ssrMetaTarget.title = title;
    ssrMetaTarget.description = description;
    ssrMetaTarget.robots = options?.robots;
    ssrMetaTarget.ogType = options?.ogType;
    ssrMetaTarget.structuredData = normalizeSchemas(options?.structuredData);
  }
}

/**
 * Sets per-page document title, meta description, robots directive, canonical URL,
 * Open Graph, Twitter Card metadata, and page-specific Schema.org JSON-LD.
 */
export function usePageMeta(title: string, description: string, options?: PageMetaOptions) {
  const fullTitle = formatSeoTitle(title);
  const metaDescription = trimMetaDescription(description, 140);
  const robots = options?.robots ?? DEFAULT_ROBOTS;
  const ogType = options?.ogType ?? 'website';
  const schemas = normalizeSchemas(options?.structuredData);
  const serializedSchemas = schemas ? JSON.stringify(schemas) : '';

  recordSsrMeta(fullTitle, metaDescription, options);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = fullTitle;

    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    const canonicalUrl = `${SITE_ORIGIN}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;

    upsertMetaTag('name', 'description', metaDescription);
    upsertMetaTag('name', 'robots', robots);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:site_name', 'Yazhven Technologies');
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', metaDescription);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', DEFAULT_SOCIAL_IMAGE);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', metaDescription);
    upsertMetaTag('name', 'twitter:image', DEFAULT_SOCIAL_IMAGE);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const parsedSchemas = serializedSchemas
      ? (JSON.parse(serializedSchemas) as Record<string, unknown>[])
      : undefined;
    upsertPageSchemaScript(parsedSchemas);
  }, [fullTitle, metaDescription, robots, ogType, serializedSchemas]);
}
