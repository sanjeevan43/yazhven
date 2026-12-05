import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AIEngineProvider } from '../features/ai';
import { ServiceDetailPage } from '../pages/ServiceDetailPage';
import { PricingPage } from '../pages/PricingPage';
import { BlogPage } from '../pages/BlogPage';
import { BlogArticlePage } from '../pages/BlogArticlePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { AboutPage } from '../pages/AboutPage';
import { AssistantPage } from '../pages/AssistantPage';
import { ProductsPage } from '../pages/ProductsPage';
import { WorkPage } from '../pages/WorkPage';
import { TeamPage } from '../pages/TeamPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';
import { LocationLandingPage } from '../pages/LocationLandingPage';
import { ServicesPage } from '../pages/ServicesPage';
import { locationLandingsData } from '../data/locations';
import { projectsData } from '../data/projects';
import { formatSeoTitle, trimMetaDescription } from '../hooks/usePageMeta';
import { buildCategoryCollectionSchema, buildEcommerceProductSchemas } from '../lib/seoSchema';
import { detectAiReferralSource } from '../lib/conversion';
import {
  computeTopicalAuthoritySummary,
  serializeContentAuthorityToCsv,
} from '../lib/contentAudit';
import {
  getLocalHubMonitorRows,
  serializeLocalSeoMonitorToCsv,
} from '../lib/localSeoMonitor';

function assertNoHeadingSkips(container: HTMLElement) {
  const headings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  let prevLevel = 0;
  for (const h of headings) {
    const level = Number(h.tagName.slice(1));
    expect(level).toBeLessThanOrEqual(prevLevel + 1);
    prevLevel = level;
  }
}

describe('SEO Metadata, Schema.org JSON-LD, and AI/GEO Crawl Files', () => {
  it('provides llms.txt, llms-full.txt, robots.txt with AI crawlers, and public sitemap routes', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const llms = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
    const llmsFull = fs.readFileSync(path.join(publicDir, 'llms-full.txt'), 'utf8');
    const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
    const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');

    expect(llms).toContain('https://yazhven-f7ec8.web.app/');
    expect(llmsFull).toContain('Yazhven Technologies');
    expect(robots).toContain('OAI-SearchBot');
    expect(robots).toContain('PerplexityBot');
    expect(robots).toContain('User-agent: GPTBot\nDisallow: /');
    expect(robots).toContain('User-agent: Google-Extended\nDisallow: /');
    expect(robots).toContain('Disallow: /client-portal');
    expect(robots).toContain('Sitemap: https://yazhven-f7ec8.web.app/sitemap.xml');
    expect(llms).toContain('software-development-company-chennai');
    expect(sitemap).toContain('https://yazhven-f7ec8.web.app/services/website-development');
    expect(sitemap).not.toContain('/client-portal');
  });

  it('injects Service and BreadcrumbList JSON-LD on ServiceDetailPage', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/services/website-development']}>
          <Routes>
            <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const schemaScript = document.querySelector('script[data-page-schema="true"]');
    expect(schemaScript).not.toBeNull();
    const parsed = JSON.parse(schemaScript!.textContent || '{}');
    const types = parsed['@graph'].map((n: { '@type': string }) => n['@type']);
    expect(types).toContain('BreadcrumbList');
    expect(types).toContain('Service');
    expect(types).not.toContain('FAQPage');
  });

  it('injects OfferCatalog JSON-LD on PricingPage without ineligible FAQ rich-result markup', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <PricingPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const schemaScript = document.querySelector('script[data-page-schema="true"]');
    expect(schemaScript).not.toBeNull();
    const parsed = JSON.parse(schemaScript!.textContent || '{}');
    const types = parsed['@graph'].map((n: { '@type': string }) => n['@type']);
    expect(types).toContain('BreadcrumbList');
    expect(types).not.toContain('FAQPage');
    expect(JSON.stringify(parsed)).toContain('OfferCatalog');
  });

  it('injects Blog and BlogPosting JSON-LD on BlogPage', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <BlogPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const schemaScript = document.querySelector('script[data-page-schema="true"]');
    expect(schemaScript).not.toBeNull();
    const parsed = JSON.parse(schemaScript!.textContent || '{}');
    expect(JSON.stringify(parsed)).toContain('BlogPosting');
  });

  it('sets noindex, nofollow on NotFoundPage and clears page schema', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <NotFoundPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const robotsMeta = document.querySelector('meta[name="robots"]');
    expect(robotsMeta?.getAttribute('content')).toBe('noindex, nofollow');
    expect(document.querySelector('script[data-page-schema="true"]')).toBeNull();
  });

  it('trims meta descriptions within 140 characters, caps titles at 60 characters, and preserves sequential heading levels', () => {
    const longText =
      'Interactive geospatial platform for discovering local businesses and community storefronts across Tamil Nadu and India with real-time cloud sync and fast mobile search.';
    const trimmed = trimMetaDescription(longText);
    expect(trimmed.length).toBeLessThanOrEqual(140);

    for (const proj of projectsData) {
      const seoTitle = formatSeoTitle(proj.title);
      expect(seoTitle.length).toBeLessThanOrEqual(60);
      expect(seoTitle).toContain('Yazhven Technologies');
    }

    for (const ui of [
      <AboutPage key="about" />,
      <AssistantPage key="assistant" />,
      <ProductsPage key="products" />,
      <WorkPage key="work" />,
      <PricingPage key="pricing" />,
    ]) {
      const { container, unmount } = render(
        <AIEngineProvider>
          <MemoryRouter>{ui}</MemoryRouter>
        </AIEngineProvider>,
      );
      assertNoHeadingSkips(container);
      unmount();
    }
  });

  it('injects Person schema on TeamPage, per-project social image on ProjectDetailPage, Product schema on ProductDetailPage, and supports e-commerce helpers', () => {
    const teamRender = render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/team']}>
          <TeamPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );
    const teamSchema = JSON.parse(
      document.querySelector('script[data-page-schema="true"]')?.textContent || '{}',
    );
    expect(teamSchema['@graph'].map((n: { '@type': string }) => n['@type'])).toContain('Person');
    teamRender.unmount();

    const projectRender = render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/work/omniflow-mapper']}>
          <Routes>
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toContain(
      '/images/projects/omniflow-mapper.jpg',
    );
    projectRender.unmount();

    const productRender = render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/products/omniflow']}>
          <Routes>
            <Route path="/products/:slug" element={<ProductDetailPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );
    const productSchema = JSON.parse(
      document.querySelector('script[data-page-schema="true"]')?.textContent || '{}',
    );
    expect(productSchema['@graph'].map((n: { '@type': string }) => n['@type'])).toContain('Product');
    productRender.unmount();

    const ecomProduct = buildEcommerceProductSchemas({
      name: 'Cloud Backup Appliance',
      description: 'Hardware appliance with encrypted cloud snapshots.',
      slug: 'cloud-backup-appliance',
      category: 'Storage Hardware',
      image: '/images/projects/omniflow-mapper.jpg',
      availability: 'InStock',
      price: 24999,
      priceCurrency: 'INR',
    });
    expect(JSON.stringify(ecomProduct)).toContain('https://schema.org/InStock');

    const ecomCategory = buildCategoryCollectionSchema({
      name: 'Storage Hardware',
      description: 'Enterprise storage appliances and backup units.',
      path: '/categories/storage-hardware',
      items: [{ name: 'Cloud Backup Appliance', path: '/products/cloud-backup-appliance' }],
    });
    expect(JSON.stringify(ecomCategory)).toContain('CollectionPage');
  });

  it('renders all 6 regional India location landing pages with Service areaServed JSON-LD and ServicesPage links', () => {
    for (const loc of locationLandingsData) {
      const { unmount } = render(
        <AIEngineProvider>
          <MemoryRouter initialEntries={[`/${loc.slug}`]}>
            <LocationLandingPage slug={loc.slug} />
          </MemoryRouter>
        </AIEngineProvider>,
      );

      expect(document.title).toContain('Yazhven Technologies');
      expect(document.title.length).toBeLessThanOrEqual(60);
      const schemaText =
        document.querySelector('script[data-page-schema="true"]')?.textContent || '';
      expect(schemaText).toContain(loc.city);
      expect(schemaText).toContain('"Service"');
      expect(schemaText).toContain('"BreadcrumbList"');
      unmount();
    }

    const servicesRender = render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/services']}>
          <ServicesPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );
    expect(servicesRender.container.innerHTML).toContain('software-development-company-chennai');
    expect(servicesRender.container.innerHTML).toContain('website-development-company-bengaluru');
    servicesRender.unmount();
  });

  it('detects AI answer-engine referrals from referrer hosts and utm_source parameters', () => {
    expect(detectAiReferralSource('https://chatgpt.com/share/abc', '')).toBe('ChatGPT Search');
    expect(detectAiReferralSource('https://www.perplexity.ai/search/123', '')).toBe('Perplexity');
    expect(detectAiReferralSource('', '?utm_source=chatgpt.com')).toBe('ChatGPT Search');
    expect(detectAiReferralSource('https://www.google.com/', '')).toBeNull();
  });

  it('renders dedicated BlogArticlePage with BlogPosting schema, author, TOC, and computes Topical Authority CSV', () => {
    const articleRender = render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/blog/website-development-cost-in-india-guide']}>
          <Routes>
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(document.title).toContain('Yazhven Technologies');
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'article',
    );
    const schemaText =
      document.querySelector('script[data-page-schema="true"]')?.textContent || '';
    expect(schemaText).toContain('BlogPosting');
    expect(schemaText).toContain('BreadcrumbList');
    expect(articleRender.container.innerHTML).toContain('In This Guide');
    articleRender.unmount();

    const summary = computeTopicalAuthoritySummary();
    expect(summary.publishedCount).toBeGreaterThanOrEqual(16);
    expect(summary.coveredPillarsCount).toBeGreaterThanOrEqual(9);
    const csv = serializeContentAuthorityToCsv(summary.rows);
    expect(csv).toContain('Title,URL,Content Pillar');
  });

  it('tracks all 7 regional India Local SEO hubs including Delhi NCR and serializes Local SEO monitor CSV', () => {
    const rows = getLocalHubMonitorRows();
    expect(rows.length).toBeGreaterThanOrEqual(7);
    expect(rows.some((r) => r.url.endsWith('/it-company-delhi'))).toBe(true);
    const localCsv = serializeLocalSeoMonitorToCsv();
    expect(localCsv).toContain('City / Region,State,Canonical Landing URL');
    expect(localCsv).toContain('Delhi NCR');
  });
});
