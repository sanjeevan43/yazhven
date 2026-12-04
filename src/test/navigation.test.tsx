import { describe, it, expect } from 'vitest';
import { mainNavLinks, footerQuickLinks } from '../data/navigation';

describe('Navigation Links Configuration', () => {
  it('includes all mandatory primary pages in mainNavLinks', () => {
    const linkPaths = mainNavLinks.map((l) => l.href);
    expect(linkPaths).toContain('/services');
    expect(linkPaths).toContain('/products');
    expect(linkPaths).toContain('/work');
    expect(linkPaths).toContain('/about');
    expect(linkPaths).toContain('/contact');
    expect(linkPaths).toContain('/assistant');
  });

  it('includes proper names for navigation items', () => {
    const names = mainNavLinks.map((l) => l.name);
    expect(names).toContain('Services');
    expect(names).toContain('Products');
    expect(names).toContain('Work');
    expect(names).toContain('About');
    expect(names).toContain('Contact');
    expect(names).toContain('AI Assistant');
  });

  it('verifies footer quick links point to valid routes', () => {
    footerQuickLinks.forEach((link) => {
      expect(link.href.startsWith('/')).toBe(true);
      expect(link.name.length).toBeGreaterThan(1);
    });
  });
});
