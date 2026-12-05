# Yazhven Technologies — Content SEO, Topic Cluster & 90-Day Publishing System

## 1. 10-Pillar Content Architecture & Topic Cluster Map

Every pillar combines a transactional/commercial service hub page with crawlable supporting guides (`/blog/:slug`) connected via bidirectional contextual links:

| # | Content Pillar | Service / Core Hub URL | Supporting Guides (Published `/blog/:slug`) |
|---|---|---|---|
| 1 | **Website Development** | `/services/website-development` · `/pricing` | `/blog/website-development-cost-in-india-guide` · `/blog/wordpress-vs-custom-website-small-business-india` |
| 2 | **Web Application Development** | `/services/web-application-development` | `/blog/transactional-concurrency-locks-in-booking-systems` |
| 3 | **Mobile App Development** | `/services/mobile-application-development` | `/blog/mobile-app-development-cost-india-startups` · `/blog/mobile-offline-queueing-for-field-telemetry` |
| 4 | **Custom Software Development** | `/services/custom-software-development` | `/blog/how-to-choose-a-software-development-company-in-india` · `/blog/custom-software-vs-ready-made-software-india` |
| 5 | **E-commerce Development** | `/services/ecommerce-development` | `/blog/ecommerce-development-guide-indian-retailers` |
| 6 | **SaaS Development** | `/services/web-application-development` | `/blog/how-startups-build-first-saas-product-india` · `/blog/best-technology-stack-indian-startups-guide` |
| 7 | **AI Application Development** | `/services/ai-automation-solutions` · `/assistant` | `/blog/running-private-llms-in-browser-with-webgpu` |
| 8 | **Business Automation** | `/services/ai-automation-solutions` | `/blog/business-automation-benefits-eliminating-spreadsheets` · `/blog/replacing-manual-spreadsheets-with-custom-software` |
| 9 | **UI/UX Design** | `/services/ui-ux-design` | `/blog/device-adaptive-3d-websites-for-phones-tablets-laptops` · `/blog/framer-motion-scroll-choreography-guide` |
| 10 | **Technology Consulting** | `/process` · `/about` · `/technologies` | `/blog/technology-consulting-evaluating-software-companies-india` |

---

## 2. Keyword Research Matrix Across Search Intents

*(Numeric monthly search volumes and keyword difficulty require Google Keyword Planner / Search Console data; never fabricated.)*

- **Transactional / Pricing Intent:** `website development cost in India`, `affordable website development ₹6000 India`, `custom web app development pricing` -> Target: `/pricing` + `/blog/website-development-cost-in-india-guide`
- **Commercial Investigation:** `how to choose a software development company in India`, `best technology stack for Indian startups`, `ecommerce development for Indian retailers` -> Target: `/blog/how-to-choose-a-software-development-company-in-india`, `/blog/best-technology-stack-indian-startups-guide`
- **Comparison Intent:** `custom software vs ready made software India`, `WordPress vs custom website India` -> Target: `/blog/custom-software-vs-ready-made-software-india`, `/blog/wordpress-vs-custom-website-small-business-india`
- **Informational / Technical Tutorials:** `run WebLLM WebGPU in browser`, `prevent double bookings PostgreSQL row lock`, `offline GPS queue Swift` -> Target: `/blog/running-private-llms-in-browser-with-webgpu`, etc.

---

## 3. Reusable SEO Content CMS Template (`src/data/insightsAndFaq.ts`)

Every article uses the strict typed `InsightArticle` schema rendered at `/blog/:slug`:
- `title` + `seoTitle` (capped at `60` chars) + `metaDescription` (capped at `140` chars)
- `targetKeyword`, `secondaryKeywords`, `pillar`, `category`, `searchIntent`
- `author` (`Sanjeeva Moorthy M`, linked to `/team`)
- `featuredImage` + `featuredImageAlt`
- `status`: `'published' | 'draft' | 'in_review' | 'scheduled'` (only `'published'` routes enter `sitemap.xml` & pre-rendering)
- `publishedAt`, `updatedAt`, `readTime`
- `sections` (auto-generates anchor-linked Table of Contents)
- `relatedSlugs`, `relatedLinks` (contextual service/CTA bridges), `references` (official docs)
- Structured Data (`buildBlogArticleSchemas`): `BreadcrumbList` + `BlogPosting` (`datePublished`, `dateModified`, `Person` author, `Organization` publisher).

---

## 4. Content Refresh & Topical Authority Monitoring Workflow

1. Open the internal **Topical Authority** tab inside `/client-portal` (`noindex, nofollow`, powered by `src/lib/contentAudit.ts`) to inspect:
   - Total published guides, 10-pillar coverage score, internal links per article, and `updatedAt` staleness (`> 180 days` flagged `"Needs Refresh"`).
2. Click **Export Content Matrix CSV** (`yazhven-content-authority.csv`), then merge real Google Search Console exports (`Clicks`, `Impressions`, `CTR`, `Avg Position`) quarterly.
3. Preserve canonical `/blog/:slug` URLs when refreshing statistics, INR pricing updates, screenshots, or internal links (`dateModified` updates in `BlogPosting` JSON-LD automatically). Never redirect unless a topic is genuinely retired or consolidated.

---

## 5. 90-Day Publishing Roadmap

- **Month 1 (Foundation & Core Clusters):** Maintain live 10-pillar hubs + core 16 published articles; verify Search Console indexing of `/blog/*` & `/blog/category/*`; review internal link balance via `scripts/seo-audit.mjs`.
- **Month 2 (Depth & Tutorial Expansion):** Publish 2 practical guides covering *Website Security & Maintenance Checklist for Indian SMEs* and *Integrating UPI/GST Invoices in React Custom Portals* (moving `draft` -> `in_review` -> `published` cleanly after code verification).
- **Month 3 (Refresh, CTR & Conversion Optimization):** Review 60-day Search Console impressions and click-through rates per `/blog/:slug` article, sharpen `seoTitle` / `metaDescription` on pages in positions 5–15, add fresh case-study cross-links, and audit `/pricing` -> `/contact` assists.
