# Search Console, Analytics, Local SEO & Reusable E-Commerce SEO Guide

This guide documents external account setup, consent-gated analytics configuration, and reusable SEO architecture for **Yazhven Technologies** (`https://yazhven-f7ec8.web.app`).

---

## 1. Environment Variables (`.env`)

Copy `.env.example` to `.env` (never commit `.env` with secrets) and populate only the values you actively own:

```bash
VITE_SITE_URL=https://yazhven-f7ec8.web.app

# Google Analytics 4 / Firebase Analytics (optional override; consent-gated)
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Search engine verification tokens (injected during npm run build / prerender)
VITE_GOOGLE_SITE_VERIFICATION=
VITE_BING_SITE_VERIFICATION=

# Microsoft Clarity (optional; consent-gated)
VITE_CLARITY_PROJECT_ID=
```

---

## 2. Google Search Console Setup & Sitemap Submission

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add property `https://yazhven-f7ec8.web.app` (URL prefix) or verify your custom domain via **DNS TXT** record.
   - This repository already includes the static HTML verification file `public/google4da0312e6fff7051.html`.
   - Alternatively, set `VITE_GOOGLE_SITE_VERIFICATION` in `.env` before running `npm run build`; `scripts/prerender.mjs` injects `<meta name="google-site-verification" ... />` cleanly at build time and omits placeholder tags when unset.
3. Submit your XML sitemap under **Indexing -> Sitemaps**:
   - `https://yazhven-f7ec8.web.app/sitemap.xml`
4. Validate structured data after deploy with [Google Rich Results Test](https://search.google.com/test/rich-results) across:
   - `/` (Organization, ProfessionalService, WebSite, WebPage)
   - `/services/website-development` (BreadcrumbList, Service)
   - `/products/omniflow` (BreadcrumbList, SoftwareApplication, Product)
   - `/work/omniflow-mapper` (BreadcrumbList, TechArticle)
   - `/team` (BreadcrumbList, ProfilePage, Person)
   - `/blog` (BreadcrumbList, Blog, BlogPosting)

---

## 3. Bing Webmaster Tools & Microsoft Clarity

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Either import verified properties directly from Google Search Console or set `VITE_BING_SITE_VERIFICATION` in `.env` and redeploy so `<meta name="msvalidate.01" ... />` is rendered cleanly in static HTML.
3. Submit the sitemap URL under **Sitemaps**:
   - `https://yazhven-f7ec8.web.app/sitemap.xml`
4. To enable Microsoft Clarity session heatmaps:
   - Create a project at [Microsoft Clarity](https://clarity.microsoft.com/).
   - Set `VITE_CLARITY_PROJECT_ID` in `.env`.
   - Telemetry stays **disabled** until a visitor opts in on `/cookie-policy` (`loadMicrosoftClarity` + `consentv2` in `src/lib/analyticsConsent.ts`).

---

## 4. Google Analytics 4 (Consent-Gated)

- Configured via `VITE_FIREBASE_MEASUREMENT_ID` in `src/lib/firebase.ts` and `FirebaseAnalyticsTracker` in `src/App.tsx`.
- Collection stays disabled by default (`hasAnalyticsConsent() === false`) and activates dynamically without duplicate script loads once a visitor enables optional telemetry on `/cookie-policy`.

---

## 5. Google Business Profile (Local SEO — Tamil Nadu, India)

- Only register a verified physical address or service-area business profile you genuinely operate in Tamil Nadu, India.
- Match business name (`Yazhven Technologies`), website (`https://yazhven-f7ec8.web.app`), email (`contact@yazhven.com`), and primary category (`Software company` / `Website designer`) to the `Organization` / `ProfessionalService` JSON-LD in `index.html`.
- Keep service-area coverage aligned with `areaServed` without inventing unverified street addresses, ratings, or testimonials.

---

## 6. Automated Pre-Deploy Audit & E-Commerce SEO Reuse

- Every `npm run build` automatically:
  1. Regenerates `public/sitemap.xml` (`scripts/generate-sitemap.mjs`)
  2. Builds client + SSR bundles
  3. Prerenders all public routes, `/client-portal` (`noindex`), and `/404` (`dist/404.html`)
  4. Audits all prerendered HTML files (`scripts/seo-audit.mjs`) and writes `reports/seo-audit.md`
- For future e-commerce projects, `src/lib/seoSchema.ts` exports `buildEcommerceProductSchemas`, `buildCategoryCollectionSchema`, and `mapAvailabilityToSchemaUrl`, while `src/hooks/usePageMeta.ts` supports per-route `ogImage`, `ogImageAlt`, `canonicalPath`, and `pagination` (`rel="prev"` / `rel="next"`).
