import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

const rootDir = process.cwd();

describe('Technical SEO Infrastructure: Hosting, Headers, Crawlability & Schema', () => {
  it('enforces cleanUrls, trailingSlash: false, 301 redirects, and security/noindex headers in firebase.json', () => {
    const firebaseConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'firebase.json'), 'utf8'));
    const hosting = firebaseConfig.hosting;

    expect(hosting.cleanUrls).toBe(true);
    expect(hosting.trailingSlash).toBe(false);

    const redirectSources = hosting.redirects.map((r: { source: string; type: number }) => ({
      source: r.source,
      type: r.type,
    }));
    expect(redirectSources).toEqual(
      expect.arrayContaining([
        { source: '/website-development-company-bangalore', type: 301 },
        { source: '/software-development-company-bangalore', type: 301 },
        { source: '/software-company-coimbatore', type: 301 },
        { source: '/home', type: 301 },
        { source: '/blog/category', type: 301 },
      ]),
    );

    const globalHeaderRule = hosting.headers.find((rule: { source: string }) => rule.source === '**');
    const globalHeaderKeys = globalHeaderRule.headers.map((h: { key: string }) => h.key);
    expect(globalHeaderKeys).toEqual(
      expect.arrayContaining([
        'Strict-Transport-Security',
        'X-Content-Type-Options',
        'X-Frame-Options',
        'Referrer-Policy',
        'Permissions-Policy',
        'X-Permitted-Cross-Domain-Policies',
        'Cross-Origin-Opener-Policy',
      ]),
    );

    const noindexSources = hosting.headers
      .filter((rule: { headers: { key: string; value: string }[] }) =>
        rule.headers.some((h) => h.key === 'X-Robots-Tag' && h.value.includes('noindex')),
      )
      .map((rule: { source: string }) => rule.source);
    expect(noindexSources).toEqual(
      expect.arrayContaining(['/client-portal', '/client-portal/**', '/404', '/404.html']),
    );
  });

  it('maintains header, cleanUrl, trailingSlash, and permanent redirect parity in vercel.json', () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
    expect(vercelConfig.cleanUrls).toBe(true);
    expect(vercelConfig.trailingSlash).toBe(false);
    expect(vercelConfig.redirects.length).toBeGreaterThanOrEqual(5);
    expect(vercelConfig.redirects.every((r: { permanent: boolean }) => r.permanent === true)).toBe(true);

    const globalRule = vercelConfig.headers.find((rule: { source: string }) => rule.source === '/(.*)');
    const keys = globalRule.headers.map((h: { key: string }) => h.key);
    expect(keys).toContain('Strict-Transport-Security');
    expect(keys).toContain('Permissions-Policy');
  });

  it('configures en-IN language, mobile viewport, and valid WebSite/Organization JSON-LD in index.html', () => {
    const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    expect(html).toContain('<html lang="en-IN">');
    expect(html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1.0" />');
    expect(html).toContain('<meta property="og:locale" content="en_IN" />');

    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(jsonLdMatch).toBeTruthy();
    const parsed = JSON.parse(jsonLdMatch![1]);
    expect(parsed['@context']).toBe('https://schema.org');
    const websiteNode = parsed['@graph'].find((n: { '@type': string }) => n['@type'] === 'WebSite');
    expect(websiteNode).toBeTruthy();
    expect(websiteNode.inLanguage).toBe('en-IN');
    expect(websiteNode.description).toBeTruthy();
  });

  it('keeps CSS and JS assets crawlable in robots.txt and keeps sitemap clean with valid lastmod dates', () => {
    const robots = fs.readFileSync(path.join(rootDir, 'public', 'robots.txt'), 'utf8');
    expect(robots).not.toMatch(/^Disallow:\s*(?:\/assets\/|\/\*\.css|\/\*\.js)\s*$/im);

    const sitemap = fs.readFileSync(path.join(rootDir, 'public', 'sitemap.xml'), 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, v]) => v);
    const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(([, v]) => v);

    expect(locs.length).toBeGreaterThan(60);
    expect(new Set(locs).size).toBe(locs.length);
    expect(locs.every((loc) => loc.startsWith('https://') && !loc.includes('?'))).toBe(true);
    expect(lastmods.length).toBe(locs.length);
    expect(lastmods.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))).toBe(true);
  });
});
