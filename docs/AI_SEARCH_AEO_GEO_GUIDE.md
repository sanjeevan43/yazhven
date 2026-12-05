# Yazhven Technologies — Advanced AI Search (AEO, GEO, Entity & Crawler) Architecture

This document explains how **Yazhven Technologies** (`https://yazhven-f7ec8.web.app`) is engineered for discoverability across Google Search, Google AI Overviews / AI Mode, Bing / Microsoft Copilot, ChatGPT Search, Perplexity, and Gemini—while keeping strict factual accuracy and privacy boundaries.

---

## 1. AI Crawler Governance (`public/robots.txt`)

Rather than blindly allowing every scraper or blocking all automated user-agents, [public/robots.txt](file:///c:/projects/yazhven/yazhven%20profile/public/robots.txt) separates **Search & Live Citation Discovery** from **Third-Party Model Training**, while restricting `/client-portal` and `/api/`:

| User-Agent | Purpose | Policy | Rationale |
|---|---|---|---|
| `Googlebot` | Core Google Search indexing & Google AI Overviews / AI Mode | `Allow: /` (Disallow `/client-portal`, `/api/`) | Required for traditional Google Search, AI Overviews, and AI Mode inclusion. |
| `Bingbot` | Microsoft Bing index & Copilot grounded web answers | `Allow: /` (Disallow `/client-portal`, `/api/`) | Powers Bing organic results and Copilot citation grounding. |
| `OAI-SearchBot` | OpenAI discovery crawler for ChatGPT Search citations & links | `Allow: /` (Disallow `/client-portal`, `/api/`) | Surfaces Yazhven pages as linked citations in ChatGPT Search, independent of model training. |
| `ChatGPT-User` | On-demand retrieval triggered when a user asks ChatGPT to fetch a link | `Allow: /` (Disallow `/client-portal`, `/api/`) | Enables live lookup of service specs & pricing when prompted by a user. *(OpenAI notes `robots.txt` may not constrain explicit user-initiated fetches.)* |
| `PerplexityBot` & `Perplexity-User` | Perplexity search indexing & live citation retrieval | `Allow: /` (Disallow `/client-portal`, `/api/`) | Enables Perplexity answers and source cards to cite accurate public pages. |
| `Claude-SearchBot`, `Claude-User`, `Applebot` | Search citation discovery & Apple Spotlight/Siri | `Allow: /` (Disallow `/client-portal`, `/api/`) | Preserves search visibility across Anthropic search & Apple ecosystem. |
| `GPTBot` | OpenAI base foundation model training crawler | `Disallow: /` | Opts out of foundation model training without impacting `OAI-SearchBot` citations. |
| `Google-Extended` | Google Gemini / Vertex AI training control token | `Disallow: /` | Opts out of Gemini model training data ingestion without affecting `Googlebot` or AI Overviews. |
| `ClaudeBot`, `CCBot` | Anthropic training & Common Crawl dataset scraping | `Disallow: /` | Prevents unsolicited bulk dataset harvesting. |

---

## 2. `llms.txt` & `llms-full.txt` Scope & Realistic Expectations

- **Implemented Files:** [public/llms.txt](file:///c:/projects/yazhven/yazhven%20profile/public/llms.txt) (concise routing summary + direct Q&A facts) and [public/llms-full.txt](file:///c:/projects/yazhven/yazhven%20profile/public/llms-full.txt) (expanded company, pricing, service specs, case studies, regional hubs, and verified external profiles).
- **Pre-rendered Static HTML Guarantee:** Every route (`48/48` HTML pages including `/404` and `noindex` `/client-portal`) is statically pre-rendered at build time (`scripts/prerender.mjs`), ensuring crawlers that do not execute client-side JavaScript receive full headings, prose, canonical links, and JSON-LD directly in the initial HTML payload.
- **Important Platform Reality:** Neither `llms.txt` nor Schema.org markup guarantees citations, AI recommendations, or rankings. `llms.txt` is an optional Markdown convention that is **not** an established Google ranking factor; primary indexing still depends on crawlable HTML, sitemaps (`public/sitemap.xml`), genuine technical usefulness, and external brand corroboration.

---

## 3. AEO, GEO & Entity SEO Architecture

- **AEO (Answer Engine Optimization):**
  - Question-headed direct-answer summaries on `/` (`Key questions about working with Yazhven Technologies`), dedicated FAQ sections per service/location page, transparent INR pricing (`₹6,000+`) on `/pricing`, and buyer/cost comparison guides on `/blog`.
  - Complies strictly with Google's structured data policy: `FAQPage` markup is **not** attached merely to chase restricted rich results on general business pages.
- **GEO & Entity Disambiguation:**
  - Consistent identity across `index.html`, `/about`, `/team`, `/contact`, and JSON-LD (`Organization` + `ProfessionalService` + `WebSite` + `Person` + `Service` + `TechArticle` + `SoftwareApplication` / `Product` + `BlogPosting` + `BreadcrumbList`).
  - `sameAs` links point strictly to verified official profiles (`github.com/sanjeevan43/yazhven`, `github.com/sanjeevan-code`, `linkedin.com/in/sanjeeva-moorthy-m-845917379`, `open-vsx.org/extension/sanjeevan43/apexon`).

---

## 4. AI Search Monitoring Framework & Honest Limitations

### Automated In-App Tracking (Consent-Gated)
- `detectAiReferralSource` (`src/lib/conversion.ts`) + `FirebaseAnalyticsTracker` (`src/App.tsx`) inspect `document.referrer` and `utm_source` cleanly after a visitor opts into analytics on `/cookie-policy`, logging a session-scoped `ai_referral_visit` event alongside `page_view` and `generate_lead` (`ContactPage.tsx`).
- Recognized referral sources include `chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`, `you.com`, `phind.com`, and `kagi.com`.

### External Monitoring & Explicit Platform Limitations
- **What GA4 & Search Console Track Directly:** Referral visits carrying referrer/UTM headers from ChatGPT Search (`utm_source=chatgpt.com` / `chatgpt.com`) or Perplexity, branded query impressions (`Yazhven` / `Yazhven Technologies`), conversational long-tail queries in GSC (filter queries matching `^(who|what|when|where|why|how|which|best|cost|recommend)`), indexed page counts (`46` sitemap URLs), and contact form conversions.
- **What Is NOT Measurable Internally:** Direct in-app GA4 telemetry **cannot** see unclicked brand mentions inside ChatGPT, Perplexity, Gemini, or Google AI Overviews, nor referral traffic where an AI app strips `document.referrer`. Tracking unlinked citations requires manual prompt checks or dedicated external AI visibility tools (e.g., OpenSEO / third-party prompt monitors).
