# Technical SEO Audit & Validation Report

Generated from build artifacts for https://yazhven-f7ec8.web.app (69 indexable routes + /client-portal + /404).

## 1. Indexability, Crawling & Canonicalization

- **Indexable Pre-Rendered Pages:** 69 / 69 HTML files present in `dist/`
- **Non-Indexable Routes:** `/client-portal` (`noindex, nofollow` + `X-Robots-Tag` + excluded from sitemap) and `/404.html` (`noindex, nofollow` + `X-Robots-Tag`)
- **URL Normalization:** `cleanUrls: true`, `trailingSlash: false`, self-referencing HTTPS canonicals on 100% of indexable pages
- **Orphan Pages:** 0 unlinked sitemap pages
- **Redirect Chains / Broken Internal Links:** 0 internal redirect links, 0 non-HTTPS internal links, 0 broken internal routes

## 2. XML Sitemap & Robots.txt Validation

- **XML Sitemap (`dist/sitemap.xml`):** Well-formed `<urlset>` containing 69 canonical URLs (< 50,000 limit) with accurate per-article / build `YYYY-MM-DD` `lastmod` dates.
- **Robots.txt (`dist/robots.txt`):** Allows `/`, CSS/JS assets, Googlebot, Bingbot, and live AI search crawlers; blocks `/client-portal` and `/api/`; opts out of training scrapers (`GPTBot`, `Google-Extended`, `ClaudeBot`, `CCBot`); references canonical `Sitemap:` URL.

## 3. Core Web Vitals & Mobile SEO Readiness (Build-Time Metrics)

- **Viewport & Language:** `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, `<html lang="en-IN">`, `og:locale="en_IN"`.
- **Hero LCP Asset Preloads (`/`):** Responsive WebP hero poster preloads with `fetchpriority="high"` (`hero-video-poster-mobile.webp`: 36.9 kB, `hero-video-poster.webp`: 87.5 kB).
- **Hero Video Payloads:** Desktop (`yazhven-logo-reveal.mp4`: 1779.0 kB), Mobile (`yazhven-logo-reveal-mobile.mp4`: 792.9 kB).
- **Core Stylesheet:** `dist/assets/index-CezJnWlr.css` (61.9 kB).
- **Largest JS Chunks (Route/Dynamic Split):** `webllm-vendor-PMFOZltv.js` (6013.8 kB), `index-B0HFz2Gh.js` (345.7 kB), `framework-vendor-h-lahZ0g.js` (285.2 kB), `index.esm-DFNBM0Ey.js` (72.9 kB), `PricingPage-GVZkOj4l.js` (44.3 kB), `ClientPortalPage-CHBadzjB.js` (31.1 kB).
- **Note on WebLLM Chunk:** `webllm-vendor` is code-split and dynamically imported only when a user opens/initializes the optional in-browser AI assistant.

## 4. Security, Transport & Secrets Validation

- **Hosting Security Headers (`firebase.json` & `vercel.json`):** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Permitted-Cross-Domain-Policies: none`, `Cross-Origin-Opener-Policy`.
- **Mixed Content & Secret Scan:** 0 `http://` internal links; 0 private keys (`RESEND_API_KEY`, `STITCH_API_KEY`, private PEM keys) exposed in client bundles.

## 5. Structured Data Technical Validation

- **Schema Types Validated Across 69 Pages:** AboutPage, Blog, BlogPosting, BreadcrumbList, CollectionPage, ContactPage, FAQPage, Organization+ProfessionalService, Person, Product, ProfilePage, Service, SoftwareApplication, TechArticle, WebPage, WebSite.
- **Schema Rules Checked:** `@context === "https://schema.org"`, valid JSON syntax, `Organization`/`ProfessionalService` (`name`, `url`, `logo`), `WebSite` (`name`, `url`, `inLanguage`), sequential 1-based `BreadcrumbList`, `BlogPosting`, `Service`, `Product`, and `FAQPage`.

## 6. External Tools Requiring Live Domain Verification

- Submit `sitemap.xml` and inspect live indexing in **Google Search Console** and **Bing Webmaster Tools**.
- Measure live field/lab LCP, INP, and CLS using **PageSpeed Insights** and **Google Lighthouse** on the deployed HTTPS URL (not fabricated locally).
- Validate rich-result eligibility with **Google Rich Results Test** and **Schema Markup Validator**, and optionally run **Screaming Frog** against live production.
