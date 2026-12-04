import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AIEngineProvider } from '../features/ai';
import { ServiceDetailPage } from '../pages/ServiceDetailPage';
import { PricingPage } from '../pages/PricingPage';
import { BlogPage } from '../pages/BlogPage';
import { NotFoundPage } from '../pages/NotFoundPage';

describe('SEO Metadata, Schema.org JSON-LD, and AI/GEO Crawl Files', () => {
  it('provides llms.txt, llms-full.txt, robots.txt with AI crawlers, and sitemap.xml with lastmod', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const llms = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
    const llmsFull = fs.readFileSync(path.join(publicDir, 'llms-full.txt'), 'utf8');
    const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
    const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');

    expect(llms).toContain('https://yazhven-f7ec8.web.app/');
    expect(llmsFull).toContain('Yazhven Technologies');
    expect(robots).toContain('OAI-SearchBot');
    expect(robots).toContain('PerplexityBot');
    expect(robots).toContain('Sitemap: https://yazhven-f7ec8.web.app/sitemap.xml');
    expect(sitemap).toContain('<lastmod>');
  });

  it('injects Service, BreadcrumbList, and FAQPage JSON-LD on ServiceDetailPage', () => {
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
    expect(types).toContain('FAQPage');
  });

  it('injects OfferCatalog and FAQPage JSON-LD on PricingPage', () => {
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
    expect(types).toContain('FAQPage');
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
});
