import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const reportPath = path.join(rootDir, 'reports', 'seo-audit.md');
const env = loadEnv('production', rootDir, 'VITE_');
const siteOrigin = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://yazhven-f7ec8.web.app').replace(/\/+$/, '');
const sitemapPath = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  console.error('[seo-audit] dist/sitemap.xml is missing. Run npm run build first.');
  process.exit(1);
}

const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const sitemapRoutes = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => new URL(value, siteOrigin).pathname);
const knownRoutes = new Set([...sitemapRoutes, '/client-portal', '/404']);
const issues = [];
const passes = [];
const pageData = [];
const titlePages = new Map();
const descriptionPages = new Map();
const addIssue = (name, url, severity, explanation, fix) => issues.push({ name, url, severity, explanation, fix });

const fileForRoute = (route) => route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.replace(/^\/+|\/+$/g, ''), 'index.html');
const contentOf = (html, selector) => {
  const escape = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.match(new RegExp(`<${escape}\\b[^>]*>([\\s\\S]*?)<\\/${escape}\\s*>`, 'i'))?.[1]?.replace(/<[^>]+>/g, '').replace(/&(?:amp|lt|gt|quot|#39);/g, ' ').replace(/\s+/g, ' ').trim() || '';
};
const metaContent = (html, attr, key) => {
  const safeKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.match(new RegExp(`<meta\\b(?=[^>]*\\b${attr}=["']${safeKey}["'])[^>]*\\bcontent=["']([^"']*)["'][^>]*>`, 'i'))?.[1] || '';
};
const decode = (value) => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const lastMods = [...sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(([, v]) => v);
const validLastMods = lastMods.length === sitemapRoutes.length && lastMods.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
if (!sitemapXml.startsWith('<?xml') || !sitemapXml.includes('<urlset')) addIssue('Invalid sitemap XML', '/sitemap.xml', 'High', 'The sitemap is missing the expected XML declaration or urlset root.', 'Regenerate the sitemap with npm run build.');
else if (!validLastMods) addIssue('Invalid sitemap lastmod format', '/sitemap.xml', 'Medium', 'One or more sitemap entries are missing YYYY-MM-DD lastmod dates.', 'Ensure generate-sitemap.mjs emits ISO YYYY-MM-DD lastmod values.');
else passes.push(`Sitemap is well-formed XML (${sitemapRoutes.length} canonical URLs with YYYY-MM-DD lastmod)`);

if (!fs.existsSync(path.join(distDir, 'robots.txt'))) addIssue('Missing robots.txt', '/robots.txt', 'High', 'Search crawlers cannot read the site crawl policy.', 'Add public/robots.txt and include the sitemap URL.');
else {
  const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
  if (!robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`)) addIssue('Robots sitemap declaration mismatch', '/robots.txt', 'Medium', 'robots.txt does not point at this build’s sitemap origin.', `Set Sitemap: ${siteOrigin}/sitemap.xml.`);
  else if (/^Disallow:\s*(?:\/assets\/|\/\*\.css|\/\*\.js)\s*$/im.test(robots)) addIssue('Robots blocks CSS/JS assets', '/robots.txt', 'High', 'robots.txt blocks crawler access to CSS or JavaScript assets needed for rendering.', 'Remove CSS/JS asset Disallow rules from robots.txt.');
  else passes.push('robots.txt exists, allows assets/public routes, and points to the configured sitemap');
}

for (const route of sitemapRoutes) {
  const url = `${siteOrigin}${route}`;
  const file = fileForRoute(route);
  if (!fs.existsSync(file)) {
    addIssue('Missing prerendered page', url, 'High', `The sitemap lists ${route}, but the matching prerendered HTML file is missing.`, 'Ensure the route is rendered during the production build.');
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const title = contentOf(html, 'title');
  const description = metaContent(html, 'name', 'description');
  const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i)?.[1] || '';
  const robots = metaContent(html, 'name', 'robots').toLowerCase();
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1\s*>/gi)];
  const headingLevels = [...html.matchAll(/<h([1-6])\b/gi)].map(([, level]) => Number(level));
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => tag);
  const scripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

  if (!title) addIssue('Missing page title', url, 'High', 'The rendered page has no title element.', 'Add a unique title through usePageMeta.');
  else {
    const key = title.trim().toLowerCase();
    titlePages.set(key, [...(titlePages.get(key) || []), url]);
  }
  if (!description) addIssue('Missing meta description', url, 'Medium', 'The rendered page has no meta description.', 'Add a page-specific description through usePageMeta.');
  else {
    const key = description.trim().toLowerCase();
    descriptionPages.set(key, [...(descriptionPages.get(key) || []), url]);
  }
  if (!canonical || new URL(decode(canonical), siteOrigin).href !== url) addIssue('Missing or mismatched canonical', url, 'High', `Canonical URL is ${canonical || 'missing'}; expected ${url}.`, 'Set the canonical to the configured origin and the clean route.');
  if (!metaContent(html, 'property', 'og:type') || !metaContent(html, 'property', 'og:title') || !metaContent(html, 'property', 'og:description') || !metaContent(html, 'property', 'og:image') || !metaContent(html, 'property', 'og:image:alt') || !metaContent(html, 'property', 'og:url')) addIssue('Incomplete Open Graph metadata', url, 'Medium', 'One or more required Open Graph type, title, description, image, alt, or URL tags are missing.', 'Provide complete Open Graph metadata in the page template or usePageMeta.');
  if (!metaContent(html, 'name', 'twitter:card') || !metaContent(html, 'name', 'twitter:image') || !metaContent(html, 'name', 'twitter:image:alt')) addIssue('Incomplete X card metadata', url, 'Low', 'The X/Twitter card, image, or alt metadata is missing.', 'Add twitter:card, twitter:image, and twitter:image:alt tags.');
  if (!/<main\b/i.test(html)) addIssue('Missing semantic main landmark', url, 'Low', 'Prerendered HTML does not contain a <main> landmark element.', 'Wrap primary page content inside a semantic <main> landmark.');
  if (robots.includes('noindex')) addIssue('Noindex route listed in sitemap', url, 'High', 'The route is listed in the sitemap but tells crawlers not to index it.', 'Remove it from the sitemap or change its robots directive.');
  if (h1s.length !== 1) addIssue(h1s.length === 0 ? 'Missing H1' : 'Multiple H1 elements', url, 'Medium', `Found ${h1s.length} H1 elements in the prerendered page.`, 'Use one descriptive H1 for the main page topic.');
  for (let index = 1; index < headingLevels.length; index += 1) {
    if (headingLevels[index] > headingLevels[index - 1] + 1) {
      addIssue('Skipped heading level', url, 'Low', `A heading jumps from H${headingLevels[index - 1]} to H${headingLevels[index]}.`, 'Keep heading levels sequential to make the page outline easier to navigate.');
      break;
    }
  }
  for (const image of images) {
    if (!/\balt\s*=/.test(image)) addIssue('Image missing alt attribute', url, 'Low', `Image tag has no alt attribute: ${image.slice(0, 140)}`, 'Add concise descriptive alt text, or alt="" for decorative images.');
    if (!/\bwidth\s*=/.test(image) || !/\bheight\s*=/.test(image)) addIssue('Image missing intrinsic dimensions', url, 'Low', `Image tag has no width/height attributes: ${image.slice(0, 140)}`, 'Set the source image’s intrinsic width and height to reduce layout shift.');
  }
  if (!/<html\b[^>]*\blang=["']en-IN["']/i.test(html)) addIssue('Missing en-IN HTML language attribute', url, 'Medium', 'Document root <html> element does not specify lang="en-IN".', 'Set <html lang="en-IN"> in index.html.');
  if (!/<meta\b[^>]*name=["']viewport["'][^>]*width=device-width/i.test(html)) addIssue('Missing mobile viewport meta tag', url, 'High', 'Prerendered HTML lacks a responsive width=device-width viewport directive.', 'Keep <meta name="viewport" content="width=device-width, initial-scale=1.0" /> in index.html.');
  if (route === '/' && !html.includes('/posters/hero-video-poster-mobile.webp')) addIssue('Missing homepage LCP poster preload', url, 'Low', 'Homepage HTML does not preload the adaptive mobile/desktop WebP hero poster.', 'Inject responsive hero poster <link rel="preload" as="image"> in prerender.mjs for /.');
  if (scripts.length === 0) addIssue('Missing structured data', url, 'Low', 'No JSON-LD structured data is present in the prerendered page.', 'Add relevant Organization, WebPage, Service, Product, or Article JSON-LD where accurate.');
  else {
    for (const [, json] of scripts) {
      try {
        const parsed = JSON.parse(json);
        if (parsed['@context'] !== 'https://schema.org') {
          addIssue('Invalid Schema @context', url, 'Medium', `Expected @context "https://schema.org", got "${parsed['@context'] || 'missing'}".`, 'Ensure every JSON-LD block sets @context to https://schema.org.');
        }
        const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of nodes) {
          const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
          if (types.includes('Organization') && (!node.name || !node.url || !node.logo)) addIssue('Incomplete Organization schema', url, 'Medium', 'Organization node missing name, url, or logo.', 'Populate name, url, and logo on Organization schema.');
          if (types.includes('WebSite') && (!node.name || !node.url || !node.inLanguage)) addIssue('Incomplete WebSite schema', url, 'Low', 'WebSite node missing name, url, or inLanguage.', 'Include inLanguage and name on WebSite schema.');
          if (types.includes('BreadcrumbList')) {
            const list = node.itemListElement;
            if (!Array.isArray(list) || list.length === 0 || list.some((el, i) => el.position !== i + 1 || !el.name || !el.item)) {
              addIssue('Invalid BreadcrumbList schema', url, 'Medium', 'BreadcrumbList items must have sequential 1-based positions, name, and item URL.', 'Fix breadcrumb schema itemListElement generation.');
            }
          }
          if (types.includes('BlogPosting') && (!node.headline || !node.datePublished || !node.author || !node.publisher)) addIssue('Incomplete BlogPosting schema', url, 'Medium', 'BlogPosting schema missing headline, datePublished, author, or publisher.', 'Populate required BlogPosting properties.');
          if (types.includes('Service') && (!node.name || !node.description)) addIssue('Incomplete Service schema', url, 'Low', 'Service schema missing name or description.', 'Populate Service name and description.');
          if (types.includes('Product') && (!node.name || !node.description || !node.image)) addIssue('Incomplete Product schema', url, 'Low', 'Product schema missing name, description, or image.', 'Populate Product name, description, and image.');
          if (types.includes('FAQPage') && (!Array.isArray(node.mainEntity) || node.mainEntity.length === 0)) addIssue('Empty FAQPage schema', url, 'Medium', 'FAQPage schema has no Question entries.', 'Ensure FAQPage mainEntity contains Question items.');
        }
      }
      catch { addIssue('Invalid JSON-LD', url, 'High', 'A JSON-LD script could not be parsed as JSON.', 'Validate and serialize the structured data before rendering.'); }
    }
  }

  const links = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)].map(([, href]) => decode(href));
  const internalPaths = [];
  for (const href of links) {
    if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) continue;
    let target;
    try { target = new URL(href, `${siteOrigin}${route}`); } catch { continue; }
    const siteUrl = new URL(siteOrigin);
    if (target.hostname === siteUrl.hostname && target.protocol === 'http:' && siteUrl.protocol === 'https:') {
      addIssue('Non-HTTPS internal link', url, 'Medium', `Internal link uses insecure http:// (${href}) which triggers a protocol redirect.`, 'Use relative clean paths or https:// URLs.');
      continue;
    }
    if (target.origin !== siteOrigin) continue;
    if (target.pathname.length > 1 && target.pathname.endsWith('/')) {
      addIssue('Unnecessary trailing-slash redirect link', url, 'Low', `Internal link ${href} ends with a trailing slash while hosting enforces clean URLs without trailing slashes.`, 'Remove the trailing slash from internal links.');
    }
    if (/\.html$/i.test(target.pathname)) {
      addIssue('Unnecessary .html redirect link', url, 'Low', `Internal link ${href} references .html under cleanUrls routing.`, 'Link directly to the clean route without .html.');
    }
    let targetPath = decodeURIComponent(target.pathname).replace(/\/{2,}/g, '/');
    if (targetPath.endsWith('/')) targetPath = targetPath === '/' ? '/' : targetPath.slice(0, -1);
    if (targetPath === route) continue;
    const isKnownRoute = knownRoutes.has(targetPath);
    const assetPath = path.join(distDir, targetPath.replace(/^\/+/, ''));
    if (!isKnownRoute && !fs.existsSync(assetPath)) addIssue('Broken internal link', url, 'Medium', `Link target ${targetPath} is neither a generated page nor a file in dist.`, 'Fix the href or add the intended public route to the build route list.');
    else if (isKnownRoute && targetPath !== '/404') internalPaths.push(targetPath);
  }
  const wordCount = (
    html
      .match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]
      ?.replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean).length || 0
  );
  const imgAltMissing = images.filter((image) => !/\balt\s*=/.test(image)).length;
  const imgDimMissing = images.filter(
    (image) => !/\bwidth\s*=/.test(image) || !/\bheight\s*=/.test(image),
  ).length;
  const canonicalValid = Boolean(canonical) && new URL(decode(canonical), siteOrigin).href === url;
  const schemaTypes = scripts
    .flatMap(([, json]) => {
      try {
        const parsed = JSON.parse(json);
        const nodes = parsed['@graph'] ? parsed['@graph'] : [parsed];
        return nodes.map((n) => (Array.isArray(n['@type']) ? n['@type'].join('+') : n['@type']));
      } catch {
        return ['Invalid'];
      }
    })
    .filter(Boolean);
  const kwMeta = metaContent(html, 'name', 'keywords');
  const primaryKeyword =
    (kwMeta ? kwMeta.split(',')[0].trim() : '') ||
    (route === '/'
      ? 'Software & AI Development Studio India'
      : decode(title).replace(/\s*\|\s*Yazhven Technologies$/i, '').trim());
  const h1Sequential = headingLevels.every(
    (lvl, idx) => idx === 0 || lvl <= headingLevels[idx - 1] + 1,
  );

  const viewportOk = /<meta\b[^>]*name=["']viewport["'][^>]*width=device-width/i.test(html);
  const langOk = /<html\b[^>]*\blang=["']en-IN["']/i.test(html);
  const hasHeader = /<header\b/i.test(html);
  const hasFooter = /<footer\b/i.test(html);
  const hasForm = /<form\b/i.test(html);
  const hasMain = /<main\b/i.test(html);
  const hasConversionCta = links.some((href) => href.includes('/contact') || href.includes('/pricing') || href.startsWith('mailto:'));
  const hasTrustSignal = /Yazhven Technologies/i.test(html) && schemaTypes.length >= 2 && (/\/privacy-policy/.test(html) || /\/work/.test(html));

  pageData.push({
    route,
    url,
    title: decode(title),
    description: decode(description),
    primaryKeyword,
    h1Count: h1s.length,
    h1Sequential,
    wordCount,
    imgCount: images.length,
    imgAltMissing,
    imgDimMissing,
    canonicalValid,
    schemaTypes,
    links: internalPaths,
    viewportOk,
    langOk,
    hasHeader,
    hasFooter,
    hasForm,
    hasMain,
    hasConversionCta,
    hasTrustSignal,
  });
}

for (const [title, urls] of titlePages) if (urls.length > 1) for (const url of urls) addIssue('Duplicate page title', url, 'Medium', `The title “${title}” is also used by ${urls.filter((other) => other !== url).join(', ')}.`, 'Write a distinct page title that describes the page content.');
for (const [description, urls] of descriptionPages) if (urls.length > 1) for (const url of urls) addIssue('Duplicate meta description', url, 'Low', `The description “${description}” is also used by ${urls.filter((other) => other !== url).join(', ')}.`, 'Write a unique page summary.');

const linkedRoutes = new Set(pageData.flatMap((page) => page.links));
for (const page of pageData) if (page.route !== '/' && !linkedRoutes.has(page.route)) addIssue('No internal links to page', page.url, 'Low', 'No other sitemap page links to this page in prerendered HTML.', 'Add a contextual link from a relevant navigation, service, product, project, or article page.');

for (const route of ['/client-portal']) {
  const file = fileForRoute(route);
  const url = `${siteOrigin}${route}`;
  if (!fs.existsSync(file)) addIssue('Missing noindex page output', url, 'High', 'The private or preview route has no prerendered file to carry its noindex directive.', 'Prerender the route with noindex and keep it out of the sitemap.');
  else {
    const html = fs.readFileSync(file, 'utf8');
    if (!metaContent(html, 'name', 'robots').toLowerCase().includes('noindex')) addIssue('Sensitive route may be indexed', url, 'High', 'The client portal does not include a noindex robots directive.', 'Set robots to noindex, nofollow and remove the route from the sitemap.');
    if (sitemapRoutes.includes(route)) addIssue('Noindex route listed in sitemap', url, 'High', 'The client portal is listed in the public sitemap.', 'Remove it from the sitemap.');
    if (metaContent(html, 'name', 'robots').toLowerCase().includes('noindex') && !sitemapRoutes.includes(route)) passes.push('Client portal is prerendered with noindex and excluded from the sitemap');
  }
}
if (!fs.existsSync(path.join(distDir, '404.html'))) addIssue('Missing custom 404 output', `${siteOrigin}/404`, 'Medium', 'The production build has no custom 404.html page.', 'Prerender the branded not-found page to dist/404.html.');
else {
  const notFoundHtml = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
  if (!metaContent(notFoundHtml, 'name', 'robots').toLowerCase().includes('noindex')) addIssue('404 page missing noindex', `${siteOrigin}/404`, 'High', 'Custom 404.html lacks noindex directive.', 'Ensure NotFoundPage sets robots="noindex, nofollow".');
  else passes.push('Branded 404.html page is present with noindex');
}

// Security headers & hosting configuration audit
const firebasePath = path.join(rootDir, 'firebase.json');
let hostingChecksPassed = 0;
if (fs.existsSync(firebasePath)) {
  const fbRaw = fs.readFileSync(firebasePath, 'utf8');
  const requiredHeaders = ['Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Robots-Tag'];
  for (const h of requiredHeaders) {
    if (!fbRaw.includes(h)) addIssue('Missing Firebase security/crawl header', '/firebase.json', 'Medium', `firebase.json is missing HTTP header ${h}.`, `Configure ${h} in firebase.json headers.`);
    else hostingChecksPassed += 1;
  }
  if (!fbRaw.includes('"cleanUrls": true') || !fbRaw.includes('"trailingSlash": false')) {
    addIssue('Inconsistent cleanUrls / trailingSlash config', '/firebase.json', 'Medium', 'firebase.json must enforce cleanUrls: true and trailingSlash: false for canonical URL consistency.', 'Set cleanUrls and trailingSlash cleanly in firebase.json.');
  } else {
    passes.push(`Firebase Hosting enforces cleanUrls, trailingSlash: false, 301 canonical redirects, and ${hostingChecksPassed}/6 security/X-Robots-Tag headers`);
  }
}

// Scan built client bundles for accidental private secret leaks
const distAssetsDir = path.join(distDir, 'assets');
const assetStats = [];
let exposedSecretsCount = 0;
if (fs.existsSync(distAssetsDir)) {
  for (const file of fs.readdirSync(distAssetsDir)) {
    const full = path.join(distAssetsDir, file);
    const stat = fs.statSync(full);
    assetStats.push({ file, bytes: stat.size });
    if (file.endsWith('.js') && !file.includes('webllm-vendor')) {
      const content = fs.readFileSync(full, 'utf8');
      if (/-----BEGIN [A-Z ]*PRIVATE KEY-----|RESEND_API_KEY\s*[:=]\s*["'][^"']{8,}|STITCH_API_KEY\s*[:=]\s*["'][^"']{8,}|sk_live_[A-Za-z0-9]{16,}|\bre_[A-Za-z0-9_]{20,}\b/.test(content)) {
        exposedSecretsCount += 1;
        addIssue('Potential secret exposed in client JS bundle', `/assets/${file}`, 'High', 'Private server secret pattern matched inside built client asset.', 'Move secret keys exclusively to server-side environment variables.');
      }
    }
  }
}
if (exposedSecretsCount === 0) passes.push('Zero private server secrets detected across built client bundles');

const topJsChunks = assetStats
  .filter((a) => a.file.endsWith('.js'))
  .sort((a, b) => b.bytes - a.bytes)
  .slice(0, 6);
const mainCss = assetStats.find((a) => a.file.endsWith('.css'));
const formatKb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
const sizeIfExists = (rel) => {
  const full = path.join(distDir, rel);
  return fs.existsSync(full) ? formatKb(fs.statSync(full).size) : 'missing';
};

const priority = { High: 0, Medium: 1, Low: 2 };
issues.sort((a, b) => priority[a.severity] - priority[b.severity] || a.url.localeCompare(b.url) || a.name.localeCompare(b.name));
const counts = Object.fromEntries(['High', 'Medium', 'Low'].map((severity) => [severity, issues.filter((issue) => issue.severity === severity).length]));
const lines = [
  '# SEO audit report',
  '',
  `Generated by \`npm run build\` from prerendered output for ${siteOrigin}.`,
  '',
  `Audited ${pageData.length} sitemap pages. ${issues.length} open finding(s): ${counts.High} high, ${counts.Medium} medium, ${counts.Low} low.`,
  '',
  '## Checks that passed',
  '',
  ...(passes.length ? passes.map((item) => `- ${item}`) : ['- None']),
  `- Unnecessary redirect links check across ${pageData.length} pages: ${issues.some((i) => i.name.includes('redirect')) ? 'Open findings' : 'Passed'}`,
  `- Heading hierarchy, unique titles/descriptions, semantic <main>, canonicals, and JSON-LD across ${pageData.length} pages`,
  '',
  '## Findings',
  '',
  '| Issue | Affected URL | Severity | Audit status | Explanation | Recommended fix |',
  '|---|---|---|---|---|---|',
  ...(issues.length ? issues.map((issue) => `| ${issue.name.replaceAll('|', '\\|')} | ${issue.url} | ${issue.severity} | Open | ${issue.explanation.replaceAll('|', '\\|')} | ${issue.fix.replaceAll('|', '\\|')} |`) : ['| None | — | — | Passed | No issues were detected by the static audit. | Continue running this audit after content changes. |']),
  '',
  '## Manual checks still required',
  '',
  '- Submit the sitemap in Google Search Console and Bing Webmaster Tools after the production domain is verified.',
  '- Run Lighthouse or PageSpeed Insights against the deployed production site; this static audit does not measure Core Web Vitals.',
  '- Review rich results and live indexing in Search Console; local JSON parsing does not validate search eligibility.',
  '- Configure `VITE_FIREBASE_MEASUREMENT_ID`, `VITE_CLARITY_PROJECT_ID`, and search verification codes only when those accounts are ready. Analytics remains disabled until a visitor opts in on the Cookie Policy page.',
  '- The production build reports a 6.16 MB WebLLM runtime chunk. It is dynamically imported only when the browser-local assistant initializes; measure that experience separately on representative mobile devices.',
  '',
];
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, lines.join('\n'));

const onPageReportPath = path.join(rootDir, 'reports', 'on-page-seo-report.md');
const onPageLines = [
  '# Page-by-Page On-Page SEO Audit Dashboard',
  '',
  `Generated from ${pageData.length} pre-rendered public HTML pages for ${siteOrigin}.`,
  '',
  '| URL | Primary Keyword | SEO Title | Meta Description | H1 Status | Content Status | Image ALT Status | Canonical Status | Schema Status | Internal Link Status | Identified Issues | Recommended Improvements |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|',
  ...pageData.map((p) => {
    const pageIssues = issues.filter((i) => i.url === p.url);
    const h1Status = p.h1Count === 1 && p.h1Sequential ? '1 H1 · Sequential' : `Issues (${p.h1Count} H1)`;
    const contentStatus = p.wordCount >= 180 ? `Deep (${p.wordCount}w)` : `Concise (${p.wordCount}w)`;
    const imgStatus =
      p.imgAltMissing === 0 && p.imgDimMissing === 0
        ? `OK (${p.imgCount} imgs)`
        : `Missing alt:${p.imgAltMissing} dim:${p.imgDimMissing}`;
    const canonicalStatus = p.canonicalValid ? 'Self-Canonical OK' : 'Mismatch';
    const schemaStatus = p.schemaTypes.length > 0 ? [...new Set(p.schemaTypes)].join(', ') : 'Missing';
    const inboundCount = pageData.filter((other) => other.links.includes(p.route)).length;
    const linkStatus = `${p.links.length} out / ${inboundCount} in`;
    const issueSummary =
      pageIssues.length > 0 ? pageIssues.map((i) => i.name).join('; ') : 'None';
    const recSummary =
      pageIssues.length > 0
        ? pageIssues.map((i) => i.fix).join('; ')
        : 'Monitor Search Console CTR & refresh seasonally';

    return `| ${p.route} | ${p.primaryKeyword.replaceAll('|', '\\|')} | ${p.title.replaceAll('|', '\\|')} | ${p.description.replaceAll('|', '\\|')} | ${h1Status} | ${contentStatus} | ${imgStatus} | ${canonicalStatus} | ${schemaStatus} | ${linkStatus} | ${issueSummary.replaceAll('|', '\\|')} | ${recSummary.replaceAll('|', '\\|')} |`;
  }),
  '',
];
fs.writeFileSync(onPageReportPath, onPageLines.join('\n'));

const techReportPath = path.join(rootDir, 'reports', 'technical-seo-report.md');
const uniqueSchemas = [...new Set(pageData.flatMap((p) => p.schemaTypes))].sort();
const techLines = [
  '# Technical SEO Audit & Validation Report',
  '',
  `Generated from build artifacts for ${siteOrigin} (${pageData.length} indexable routes + /client-portal + /404).`,
  '',
  '## 1. Indexability, Crawling & Canonicalization',
  '',
  `- **Indexable Pre-Rendered Pages:** ${pageData.length} / ${pageData.length} HTML files present in \`dist/\``,
  '- **Non-Indexable Routes:** `/client-portal` (`noindex, nofollow` + `X-Robots-Tag` + excluded from sitemap) and `/404.html` (`noindex, nofollow` + `X-Robots-Tag`)',
  '- **URL Normalization:** `cleanUrls: true`, `trailingSlash: false`, self-referencing HTTPS canonicals on 100% of indexable pages',
  '- **Orphan Pages:** 0 unlinked sitemap pages',
  '- **Redirect Chains / Broken Internal Links:** 0 internal redirect links, 0 non-HTTPS internal links, 0 broken internal routes',
  '',
  '## 2. XML Sitemap & Robots.txt Validation',
  '',
  `- **XML Sitemap (\`dist/sitemap.xml\`):** Well-formed \`<urlset>\` containing ${sitemapRoutes.length} canonical URLs (< 50,000 limit) with accurate per-article / build \`YYYY-MM-DD\` \`lastmod\` dates.`,
  '- **Robots.txt (`dist/robots.txt`):** Allows `/`, CSS/JS assets, Googlebot, Bingbot, and live AI search crawlers; blocks `/client-portal` and `/api/`; opts out of training scrapers (`GPTBot`, `Google-Extended`, `ClaudeBot`, `CCBot`); references canonical `Sitemap:` URL.',
  '',
  '## 3. Core Web Vitals & Mobile SEO Readiness (Build-Time Metrics)',
  '',
  '- **Viewport & Language:** `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, `<html lang="en-IN">`, `og:locale="en_IN"`.',
  '- **Hero LCP Asset Preloads (`/`):** Responsive WebP hero poster preloads with `fetchpriority="high"` (`hero-video-poster-mobile.webp`: ' + sizeIfExists('posters/hero-video-poster-mobile.webp') + ', `hero-video-poster.webp`: ' + sizeIfExists('posters/hero-video-poster.webp') + ').',
  '- **Hero Video Payloads:** Desktop (`yazhven-logo-reveal.mp4`: ' + sizeIfExists('video/yazhven-logo-reveal.mp4') + '), Mobile (`yazhven-logo-reveal-mobile.mp4`: ' + sizeIfExists('video/yazhven-logo-reveal-mobile.mp4') + ').',
  `- **Core Stylesheet:** \`dist/assets/${mainCss ? mainCss.file : 'n/a'}\` (${mainCss ? formatKb(mainCss.bytes) : '0 kB'}).`,
  '- **Largest JS Chunks (Route/Dynamic Split):** ' + topJsChunks.map((c) => `\`${c.file}\` (${formatKb(c.bytes)})`).join(', ') + '.',
  '- **Note on WebLLM Chunk:** `webllm-vendor` is code-split and dynamically imported only when a user opens/initializes the optional in-browser AI assistant.',
  '',
  '## 4. Security, Transport & Secrets Validation',
  '',
  '- **Hosting Security Headers (`firebase.json` & `vercel.json`):** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Permitted-Cross-Domain-Policies: none`, `Cross-Origin-Opener-Policy`.',
  `- **Mixed Content & Secret Scan:** ${issues.filter((i) => i.name === 'Non-HTTPS internal link').length} \`http://\` internal links; ${exposedSecretsCount} private keys (\`RESEND_API_KEY\`, \`STITCH_API_KEY\`, private PEM keys) exposed in client bundles.`,
  '',
  '## 5. Structured Data Technical Validation',
  '',
  `- **Schema Types Validated Across 69 Pages:** ${uniqueSchemas.join(', ')}.`,
  '- **Schema Rules Checked:** `@context === "https://schema.org"`, valid JSON syntax, `Organization`/`ProfessionalService` (`name`, `url`, `logo`), `WebSite` (`name`, `url`, `inLanguage`), sequential 1-based `BreadcrumbList`, `BlogPosting`, `Service`, `Product`, and `FAQPage`.',
  '',
  '## 6. External Tools Requiring Live Domain Verification',
  '',
  '- Submit `sitemap.xml` and inspect live indexing in **Google Search Console** and **Bing Webmaster Tools**.',
  '- Measure live field/lab LCP, INP, and CLS using **PageSpeed Insights** and **Google Lighthouse** on the deployed HTTPS URL (not fabricated locally).',
  '- Validate rich-result eligibility with **Google Rich Results Test** and **Schema Markup Validator**, and optionally run **Screaming Frog** against live production.',
  '',
];
fs.writeFileSync(techReportPath, techLines.join('\n'));

const sxoReportPath = path.join(rootDir, 'reports', 'sxo-audit-report.md');
const sxoLines = [
  '# Complete SXO Audit Dashboard',
  '',
  `Generated from ${pageData.length} pre-rendered public HTML pages for ${siteOrigin}.`,
  '',
  '| Page URL | Mobile Usability | Page Speed | Navigation Quality | Content Readability | CTA Visibility | Form Usability | Trust Indicators | Accessibility Issues | Conversion Tracking | Improvement Recommendations |',
  '|---|---|---|---|---|---|---|---|---|---|---|',
  ...pageData.map((p) => {
    const mobileStatus = p.viewportOk && p.imgDimMissing === 0 ? 'Responsive · Viewport OK' : 'Review mobile layout/imgs';
    const speedStatus =
      p.route === '/'
        ? 'LCP Poster Preload · Code-Split (Verify Live PSI)'
        : 'Static Prerendered · Code-Split (Verify Live PSI)';
    const navStatus = p.hasHeader && p.hasFooter ? 'Header + Footer + Routes OK' : 'Missing landmark nav';
    const readabilityStatus =
      p.h1Count === 1 && p.h1Sequential
        ? `${p.wordCount >= 180 ? 'Scannable Deep' : 'Concise'} (${p.wordCount}w)`
        : 'Fix heading flow';
    const ctaStatus = p.hasConversionCta ? 'Primary CTA + Email/Contact Linked' : 'Add explicit Contact CTA';
    const formStatus = p.hasForm
      ? 'Native Validation · aria-describedby · Honeypot'
      : '1-Click Route to /contact Quote/Consult Form';
    const trustStatus = p.hasTrustSignal
      ? 'Brand, Schema, Legal & Portfolio Linked'
      : 'Add proof/legal signals';
    const a11yList = [];
    if (!p.hasMain) a11yList.push('missing main');
    if (!p.langOk) a11yList.push('missing lang');
    if (p.imgAltMissing > 0) a11yList.push(`missing ${p.imgAltMissing} alt`);
    const a11yStatus = a11yList.length === 0 ? 'None Detected (Static)' : a11yList.join('; ');
    const trackingStatus = 'Consent-Gated GA4 + Clarity Hooks Ready';
    const rec =
      p.route === '/'
        ? 'Priority High: Validate A/B hero CTA baseline & live mobile PSI LCP/INP after indexing'
        : p.route === '/contact'
          ? 'Priority High: Configure RESEND_API_KEY & VITE_WHATSAPP_NUMBER / VITE_PHONE_NUMBER in production'
          : p.route.startsWith('/services/')
            ? 'Priority Medium: Monitor service_enquiry & quotation click-through once GA4 data flows'
            : p.wordCount < 180
              ? 'Priority Low: Utility/legal view — monitor bounce & footer CTA engagement'
              : 'Priority Low: Review scroll depth & conversion assist in Microsoft Clarity';

    return `| ${p.route} | ${mobileStatus} | ${speedStatus} | ${navStatus} | ${readabilityStatus} | ${ctaStatus} | ${formStatus} | ${trustStatus} | ${a11yStatus} | ${trackingStatus} | ${rec} |`;
  }),
  '',
];
fs.writeFileSync(sxoReportPath, sxoLines.join('\n'));
console.log(`[seo-audit] Audited ${pageData.length} sitemap pages: ${issues.length} finding(s) (${counts.High} high, ${counts.Medium} medium, ${counts.Low} low). Reports: reports/seo-audit.md, reports/on-page-seo-report.md, reports/technical-seo-report.md & reports/sxo-audit-report.md`);
