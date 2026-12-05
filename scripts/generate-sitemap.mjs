import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { dedicatedServicesData } from '../src/data/serviceDetails.ts';
import { productsData } from '../src/data/products.ts';
import { projectsData } from '../src/data/projects.ts';
import { locationLandingsData } from '../src/data/locations.ts';
import { blogArticlesData } from '../src/data/insightsAndFaq.ts';
import { getCategorySlug } from '../src/data/contentClusters.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = loadEnv('production', rootDir, 'VITE_');
const siteOrigin = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://yazhven-f7ec8.web.app').replace(/\/+$/, '');

function resolveDefaultLastMod() {
  try {
    const gitDate = execSync('git log -1 --format=%cs', { cwd: rootDir, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString('utf8')
      .trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) return gitDate;
  } catch {
    // Fallback to build date when git history is unavailable
  }
  return new Date().toISOString().slice(0, 10);
}

const defaultLastMod = resolveDefaultLastMod();

const coreRoutes = [
  '/',
  '/about',
  '/services',
  '/products',
  '/work',
  '/case-studies',
  '/process',
  '/technologies',
  '/industries',
  '/team',
  '/pricing',
  '/testimonials',
  '/faq',
  '/blog',
  '/contact',
  '/careers',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
  '/assistant',
];

// Dynamically resolved public entity & e-commerce-ready routes (excludes private /client-portal and /404)
const serviceRoutes = dedicatedServicesData.map((service) => `/services/${service.slug}`);
const productRoutes = productsData.map((product) => `/products/${product.slug}`);
const projectRoutes = projectsData.map((project) => `/work/${project.slug}`);
const locationRoutes = locationLandingsData.map((location) => `/${location.slug}`);
const publishedArticles = blogArticlesData.filter(
  (article) => (article.status ?? 'published') === 'published',
);

const routeLastMod = new Map();
const pickIsoDate = (raw, fallback) => (/^\d{4}-\d{2}-\d{2}/.test(String(raw || '')) ? String(raw).slice(0, 10) : fallback);

for (const article of publishedArticles) {
  const articleDate = pickIsoDate(article.updatedAt || article.publishedAt, defaultLastMod);
  routeLastMod.set(`/blog/${article.slug}`, articleDate);
  const catRoute = `/blog/category/${getCategorySlug(article.category)}`;
  const prevCatDate = routeLastMod.get(catRoute) || '0000-00-00';
  if (articleDate > prevCatDate) routeLastMod.set(catRoute, articleDate);
}

const latestBlogDate = publishedArticles.reduce(
  (latest, article) => {
    const d = pickIsoDate(article.updatedAt || article.publishedAt, defaultLastMod);
    return d > latest ? d : latest;
  },
  defaultLastMod,
);
routeLastMod.set('/blog', latestBlogDate);

const blogArticleRoutes = publishedArticles.map((article) => `/blog/${article.slug}`);
const blogCategoryRoutes = Array.from(
  new Set(publishedArticles.map((article) => `/blog/category/${getCategorySlug(article.category)}`)),
);

const publicRoutes = [
  ...coreRoutes,
  ...serviceRoutes,
  ...productRoutes,
  ...projectRoutes,
  ...locationRoutes,
  ...blogArticleRoutes,
  ...blogCategoryRoutes,
];

const routes = [...new Set(publicRoutes)].sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
const xmlEscape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (route) =>
      `  <url><loc>${xmlEscape(`${siteOrigin}${route}`)}</loc><lastmod>${routeLastMod.get(route) || defaultLastMod}</lastmod></url>`,
  ),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), xml);
console.log(`[sitemap] Generated ${routes.length} public routes for ${siteOrigin}.`);
