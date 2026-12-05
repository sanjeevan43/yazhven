import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-prerender.js');
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');
const env = loadEnv('production', ROOT_DIR, 'VITE_');
const SITE_ORIGIN = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://yazhven-f7ec8.web.app').replace(/\/+$/, '');
const NON_INDEXABLE_ROUTES = ['/client-portal', '/404'];

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getRoutesFromSitemap() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    return ['/', ...NON_INDEXABLE_ROUTES];
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const routes = matches.map((m) => {
    try {
      return new URL(m[1]).pathname || '/';
    } catch {
      return '/';
    }
  });
  return Array.from(new Set([...routes, ...NON_INDEXABLE_ROUTES]));
}

function injectEnvironmentMetadata(templateHtml) {
  const googleCode = env.VITE_GOOGLE_SITE_VERIFICATION || process.env.VITE_GOOGLE_SITE_VERIFICATION || '';
  const bingCode = env.VITE_BING_SITE_VERIFICATION || process.env.VITE_BING_SITE_VERIFICATION || '';
  let html = templateHtml.replaceAll('https://yazhven-f7ec8.web.app', SITE_ORIGIN);
  html = googleCode
    ? html.replace('__GOOGLE_SITE_VERIFICATION__', escapeHtmlAttr(googleCode))
    : html.replace(/\s*<meta name="google-site-verification" content="__GOOGLE_SITE_VERIFICATION__"\s*\/>/, '');
  html = bingCode
    ? html.replace('__BING_SITE_VERIFICATION__', escapeHtmlAttr(bingCode))
    : html.replace(/\s*<meta name="msvalidate\.01" content="__BING_SITE_VERIFICATION__"\s*\/>/, '');
  return html;
}

function applyConfiguredOriginToCrawlFiles() {
  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, 'utf8').replaceAll('https://yazhven-f7ec8.web.app', SITE_ORIGIN);
    const configured = /^Sitemap:\s*.*$/im.test(robots)
      ? robots.replace(/^Sitemap:\s*.*$/im, `Sitemap: ${SITE_ORIGIN}/sitemap.xml`)
      : `${robots.trimEnd()}\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
    fs.writeFileSync(robotsPath, configured);
  }
  for (const filename of ['llms.txt', 'llms-full.txt']) {
    const filePath = path.join(DIST_DIR, filename);
    if (fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, fs.readFileSync(filePath, 'utf8').replaceAll('https://yazhven-f7ec8.web.app', SITE_ORIGIN));
    }
  }
}

function buildPageSchemaTag(schemas) {
  if (!Array.isArray(schemas) || schemas.length === 0) return '';
  const payload =
    schemas.length === 1
      ? { '@context': 'https://schema.org', ...schemas[0] }
      : { '@context': 'https://schema.org', '@graph': schemas };
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  return `    <script type="application/ld+json" data-page-schema="true">${safeJson}</script>\n`;
}

function injectIntoTemplate(templateHtml, route, appHtml, meta) {
  const cleanRoutePath = meta.canonicalPath ?? route;
  const canonicalUrl = `${SITE_ORIGIN}${cleanRoutePath === '/' ? '/' : cleanRoutePath.replace(/\/+$/, '')}`;
  const defaultImage = `${SITE_ORIGIN}/logo/yazhven-logo.png`;
  const socialImage = meta.ogImage || defaultImage;
  const socialImageAlt = meta.ogImageAlt || `${meta.title} preview image`;
  const safeTitleText = escapeHtmlText(meta.title);
  const safeDescAttr = escapeHtmlAttr(meta.description);
  const safeTitleAttr = escapeHtmlAttr(meta.title);
  const safeUrlAttr = escapeHtmlAttr(canonicalUrl);
  const safeImageAttr = escapeHtmlAttr(socialImage);
  const safeImageAltAttr = escapeHtmlAttr(socialImageAlt);
  const safeRobotsAttr = escapeHtmlAttr(
    meta.robots ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  );
  const safeOgTypeAttr = escapeHtmlAttr(meta.ogType ?? 'website');

  let pageHtml = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitleText}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDescAttr}" />`,
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="${safeRobotsAttr}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${safeUrlAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${safeOgTypeAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${safeUrlAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDescAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${safeImageAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:alt" content="${safeImageAltAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:url" content="${safeUrlAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDescAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${safeImageAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image:alt" content="${safeImageAltAttr}" />`,
    );

  if (meta.ogImage && meta.ogImage !== defaultImage) {
    pageHtml = pageHtml
      .replace(/\s*<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/, '')
      .replace(/\s*<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/, '');
  }

  let extraHeadTags = '';
  if (route === '/') {
    extraHeadTags +=
      '    <link rel="preload" as="image" href="/posters/hero-video-poster-mobile.webp" media="(max-width: 767px)" fetchpriority="high" />\n';
    extraHeadTags +=
      '    <link rel="preload" as="image" href="/posters/hero-video-poster.webp" media="(min-width: 768px)" fetchpriority="high" />\n';
  }
  if (meta.keywords) {
    extraHeadTags += `    <meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />\n`;
  }
  if (meta.pagination?.prev) {
    extraHeadTags += `    <link rel="prev" href="${escapeHtmlAttr(`${SITE_ORIGIN}${meta.pagination.prev}`)}" />\n`;
  }
  if (meta.pagination?.next) {
    extraHeadTags += `    <link rel="next" href="${escapeHtmlAttr(`${SITE_ORIGIN}${meta.pagination.next}`)}" />\n`;
  }

  const schemaTag = buildPageSchemaTag(meta.structuredData);
  if (extraHeadTags || schemaTag) {
    pageHtml = pageHtml.replace('</head>', `${extraHeadTags}${schemaTag}  </head>`);
  }

  // Inject rendered application markup cleanly into #root
  pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return pageHtml;
}

async function run() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error('dist-ssr/entry-prerender.js not found. Run vite build --ssr first.');
  }

  const templateHtml = injectEnvironmentMetadata(fs.readFileSync(indexHtmlPath, 'utf8'));
  applyConfiguredOriginToCrawlFiles();
  const { renderRouteHtml } = await import(pathToFileURL(SSR_ENTRY).href);
  const routes = getRoutesFromSitemap();

  let renderedCount = 0;
  for (const route of routes) {
    const { html: appHtml, meta } = renderRouteHtml(route);
    const fullHtml = injectIntoTemplate(templateHtml, route, appHtml, meta);

    const cleanRoute = route.replace(/^\/+|\/+$/g, '');
    const outPath = route === '/404'
      ? path.join(DIST_DIR, '404.html')
      : cleanRoute ? path.join(DIST_DIR, cleanRoute, 'index.html') : indexHtmlPath;
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf8');
    renderedCount += 1;
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`[prerender] Successfully pre-rendered ${renderedCount}/${routes.length} routes to static HTML.`);
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
