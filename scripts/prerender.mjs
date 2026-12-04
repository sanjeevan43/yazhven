import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-prerender.js');
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');
const SITE_ORIGIN = 'https://yazhven-f7ec8.web.app';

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
    return ['/'];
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
  return Array.from(new Set(routes));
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
  const canonicalUrl = `${SITE_ORIGIN}${route === '/' ? '/' : route.replace(/\/+$/, '')}`;
  const safeTitleText = escapeHtmlText(meta.title);
  const safeDescAttr = escapeHtmlAttr(meta.description);
  const safeTitleAttr = escapeHtmlAttr(meta.title);
  const safeUrlAttr = escapeHtmlAttr(canonicalUrl);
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
    );

  const schemaTag = buildPageSchemaTag(meta.structuredData);
  if (schemaTag) {
    pageHtml = pageHtml.replace('</head>', `${schemaTag}  </head>`);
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

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const { renderRouteHtml } = await import(pathToFileURL(SSR_ENTRY).href);
  const routes = getRoutesFromSitemap();

  let renderedCount = 0;
  for (const route of routes) {
    const { html: appHtml, meta } = renderRouteHtml(route);
    const fullHtml = injectIntoTemplate(templateHtml, route, appHtml, meta);

    const cleanRoute = route.replace(/^\/+|\/+$/g, '');
    const outPath = cleanRoute ? path.join(DIST_DIR, cleanRoute, 'index.html') : indexHtmlPath;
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
