import { useEffect } from 'react';

export const SITE_ORIGIN = (import.meta.env.VITE_SITE_URL || 'https://yazhven-f7ec8.web.app').replace(/\/+$/, '');
const DEFAULT_SOCIAL_IMAGE = `${SITE_ORIGIN}/logo/yazhven-logo.png`;
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export interface PageMetaOptions {
  robots?: string;
  ogType?: 'website' | 'article' | 'product' | 'profile';
  ogImage?: string;
  ogImageAlt?: string;
  canonicalPath?: string;
  keywords?: string;
  pagination?: {
    prev?: string;
    next?: string;
  };
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export interface CapturedPageMeta {
  title: string;
  description: string;
  robots?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  canonicalPath?: string;
  keywords?: string;
  pagination?: {
    prev?: string;
    next?: string;
  };
  structuredData?: Record<string, unknown>[];
}

export function resolveSocialImageUrl(ogImage?: string): string {
  if (!ogImage) return DEFAULT_SOCIAL_IMAGE;
  if (/^https?:\/\//i.test(ogImage)) return ogImage;
  const clean = ogImage.startsWith('/') ? ogImage : `/${ogImage}`;
  return `${SITE_ORIGIN}${clean}`;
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

function upsertLinkTag(rel: string, href?: string) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function recordSsrMeta(title: string, description: string, options?: PageMetaOptions) {
  if (typeof window === 'undefined' && ssrMetaTarget) {
    ssrMetaTarget.title = title;
    ssrMetaTarget.description = description;
    ssrMetaTarget.robots = options?.robots;
    ssrMetaTarget.ogType = options?.ogType;
    ssrMetaTarget.ogImage = options?.ogImage ? resolveSocialImageUrl(options.ogImage) : undefined;
    ssrMetaTarget.ogImageAlt = options?.ogImageAlt;
    ssrMetaTarget.canonicalPath = options?.canonicalPath;
    ssrMetaTarget.keywords = options?.keywords;
    ssrMetaTarget.pagination = options?.pagination;
    ssrMetaTarget.structuredData = normalizeSchemas(options?.structuredData);
  }
}

/**
 * Sets per-page document title, meta description, robots directive, canonical URL,
 * Open Graph, Twitter Card metadata, pagination links, and page-specific Schema.org JSON-LD.
 */
export function usePageMeta(title: string, description: string, options?: PageMetaOptions) {
  const fullTitle = formatSeoTitle(title);
  const metaDescription = trimMetaDescription(description, 140);
  const robots = options?.robots ?? DEFAULT_ROBOTS;
  const ogType = options?.ogType ?? 'website';
  const socialImage = resolveSocialImageUrl(options?.ogImage);
  const socialImageAlt = options?.ogImageAlt ?? `${fullTitle} preview image`;
  const canonicalPath = options?.canonicalPath;
  const keywords = options?.keywords;
  const prevPage = options?.pagination?.prev;
  const nextPage = options?.pagination?.next;
  const schemas = normalizeSchemas(options?.structuredData);
  const serializedSchemas = schemas ? JSON.stringify(schemas) : '';

  recordSsrMeta(fullTitle, metaDescription, options);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = fullTitle;

    const rawPath = canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    const cleanPath = rawPath === '/' ? '/' : `${rawPath.startsWith('/') ? '' : '/'}${rawPath.replace(/\/+$/, '')}`;
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;

    upsertMetaTag('name', 'description', metaDescription);
    upsertMetaTag('name', 'robots', robots);
    if (keywords) {
      upsertMetaTag('name', 'keywords', keywords);
    }
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:site_name', 'Yazhven Technologies');
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', metaDescription);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', socialImage);
    upsertMetaTag('property', 'og:image:alt', socialImageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTargetMeta(fullTitle, metaDescription, socialImage, socialImageAlt);

    upsertLinkTag('canonical', canonicalUrl);
    upsertLinkTag('prev', prevPage ? `${SITE_ORIGIN}${prevPage}` : undefined);
    upsertLinkTag('next', nextPage ? `${SITE_ORIGIN}${nextPage}` : undefined);

    const parsedSchemas = serializedSchemas
      ? (JSON.parse(serializedSchemas) as Record<string, unknown>[])
      : undefined;
    upsertPageSchemaScript(parsedSchemas);
  }, [
    fullTitle,
    metaDescription,
    robots,
    ogType,
    socialImage,
    socialImageAlt,
    canonicalPath,
    keywords,
    prevPage,
    nextPage,
    serializedSchemas,
  ]);
}

function upsertMetaTargetMeta(
  title: string,
  description: string,
  socialImage: string,
  socialImageAlt: string,
) {
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', socialImage);
  upsertMetaTag('name', 'twitter:image:alt', socialImageAlt);
}
