# Yazhven Technologies — Production Web Platform & AI Studio

> **Engineering What’s Next.**  
> Official corporate web platform, interactive 3D hero experience, and in-browser local AI assistant for **Yazhven Technologies**.

---

## 1. Company Identity & Positioning

- **Company Name:** Yazhven Technologies
- **Core Positioning:** Software engineering, enterprise web & mobile platforms, in-browser AI integration, digital products, and custom technology solutions.
- **Brand Personality:** Premium, Innovative, Intelligent, Futuristic, Professional, Reliable, Creative.
- **Brand Aesthetics:** Deep Amethyst Violet (`#4A2E80`) and Metallic Gold (`#D4AF37`) with Soft Cream/Alabaster backgrounds (`#FAFAFA`), subtle Blush Pink (`#FFCCD5`) accents, and Very Dark Plum typography (`#2C2536`). (Black is never used as the primary website background).

---

## 2. Brand Color System

| Token | Hex | Role | Usage |
| :--- | :--- | :--- | :--- |
| **Primary (Deep Violet)** | `#4A2E80` | Brand Anchor & Deep Amethyst | Header gradients, primary CTAs, active states, 3D sculpture accents |
| **Primary Hover** | `#3C2469` | Interactive Hover | Button hover, deep interactive states |
| **Secondary / Accent** | `#D4AF37` | Metallic Gold | Eyebrow badges, luxury highlights, gold sculpture torus, metallic borders |
| **Accent Glow** | `#F59E0B` | Warm Gold Amber | Ambient lighting, halo glow filters |
| **Soft Accent** | `#FFCCD5` | Blush Pink | Delicate gradient stops, subtle badge borders, ambient pink rim lighting |
| **Background** | `#FAFAFA` | Soft Cream / Alabaster | Primary page canvas, high-legibility crisp clean background |
| **Surface Raised** | `#FFFFFF` | Pearl White | Glassmorphic cards, modal dialogs, elevated containers |
| **Surface Tint** | `#F5F2F9` | Violet Mist / Tint | Feature card backgrounds, alternating section bands |
| **Surface Accent Tint**| `#FDFBF7` | Warm Gold Tint | Highlight containers, pricing tiers, quotes |
| **Primary Text** | `#2C2536` | Very Dark Plum | High-contrast headings, primary body copy, titles |
| **Muted Text** | `#685B7A` | Amethyst Slate | Secondary captions, subheadings, metadata |

---

## 3. Architecture & Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | **React 18** + **Vite 6** + **TypeScript (Strict Mode)** |
| **Routing** | **React Router DOM 6** with dynamic route code-splitting |
| **Styling & Design System** | **Tailwind CSS 3** with curated brand tokens + custom glassmorphic utilities |
| **3D Graphics & Hero** | **Three.js** + **React Three Fiber (R3F)** + **Drei** |
| **Motion & Micro-interactions** | **Framer Motion 11** with `prefers-reduced-motion` compliance |
| **In-Browser Local AI** | **WebLLM** (`@mlc-ai/web-llm`) + **WebGPU** + **IndexedDB Caching** |
| **Icons & Media** | **Lucide React** + High-resolution Yazhven logo & metallic sculpture assets |
| **Testing** | **Vitest** + **Testing Library (Jest DOM)** |
| **Serverless & Edge** | **Vercel Serverless Function** (`/api/contact`) |

---

## 4. Website Pages & Routing

1. **Home (`/`)**:
   - Responsive navbar with Yazhven logo, wordmark, navigation links, and "Start a Project" CTA.
   - 3D Hero section featuring the custom, logo-inspired pearl-white, Deep Amethyst, and Metallic Gold sculpture with studio lighting.
   - Core capabilities breakdown, selected services, products ecosystem, selected case studies, and differentiation grid.
2. **Services (`/services`)**:
   - Web application development
   - Mobile application development
   - AI integration and intelligent applications
   - Custom software engineering
   - UI/UX design & 3D interactive systems
   - API and backend development
3. **Products (`/products` & `/products/:slug`)**:
   - Dynamic product showcase with category filtering and truthful lifecycle status (`Available`, `In Development`, `Concept`).
   - Deep-dive product detail template with architecture diagrams, features, and demo links.
4. **Work / Portfolio (`/work` & `/work/:slug`)**:
   - Verified engineering case studies (OmniFlow, Apexon API Sentinel, Cinema Concurrency Engine, AuraFleet Telemetry Demo, PitchMap, SafeGuard).
   - Problem, solution, architecture highlights, and performance metrics.
5. **About (`/about`)**:
   - Mission, vision, core values, 5-stage development process, and technology capabilities.
6. **Contact (`/contact`)**:
   - Fully functional, accessible project enquiry form with client-side validation, loading states, direct contact channels (`contact@yazhven.com`), and serverless delivery architecture.
7. **Dedicated In-Browser AI Assistant (`/assistant`)**:
   - Full-page conversation interface powered by the local WebLLM engine with WebGPU detection and domain knowledge context.
8. **Error 404 (`*`)**:
   - Custom NotFound page with quick navigation back to home or Yazhven AI assistant.

---

## 5. WebLLM In-Browser AI Assistant Architecture

Integrated directly from `https://github.com/sanjeevan-code/web-AI.git`:
- **100% Client-Side Inference:** Executes directly on the visitor's GPU using WebGPU. No OpenAI/Gemini API keys or recurring subscription bills required.
- **Zero Cloud Leakage:** Visitor prompts and responses stay private on local hardware.
- **Adaptive Model Selection:**
  - **Mobile:** Automatically loads `SmolLM2-135M-Instruct-q0f16-MLC` (~40MB footprint) to prevent RAM/battery lag.
  - **Desktop:** Loads `Qwen2.5-0.5B-Instruct-q4f16_1-MLC` for high instruction adherence.
- **Two Unified Interfaces:**
  - *Floating Assistant:* Launcher button and slide-over panel available across all pages.
  - *Embedded Assistant:* Full-page dedicated interface at `/assistant`.
  - Both interfaces share a single `AIEngineProvider` context—preventing duplicate model downloads or state desynchronization.
- **Knowledge Context Engine:** Grounded in `src/features/ai/knowledge/yalvenKnowledge.ts`. When an answer is not in the knowledge base, the assistant truthfully declines to hallucinate and directs the visitor to `contact@yazhven.com` or `/contact`.

---

## 6. Local Development

### Prerequisites
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Installation
```bash
# Clone the repository
git clone <repo-url>
cd "yazhven profile"

# Install dependencies
npm install
```

### Running Locally
```bash
# Start Vite development server
npm run dev
```
Navigate to `http://localhost:5173/` in a WebGPU-enabled browser (Google Chrome 113+, Microsoft Edge 113+, Brave, or Safari 18+).

### Running Automated Tests
```bash
# Execute Vitest test suites
npm test
```

### Production Build
```bash
# Verify TypeScript strict compilation and Vite bundling
npm run build
```

### Search and Analytics Setup
- Set `VITE_SITE_URL` to the verified production origin before building. If omitted, canonical URLs and the generated sitemap use `https://yazhven-f7ec8.web.app`.
- Add the verification values issued by Google Search Console and Bing Webmaster Tools as `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_BING_SITE_VERIFICATION`. The build emits those meta tags only when values are configured.
- Set `VITE_FIREBASE_MEASUREMENT_ID` to the GA4 web stream measurement ID when analytics is configured. Firebase Analytics records SPA page views only after a visitor enables analytics on the Cookie Policy page.
- Set `VITE_CLARITY_PROJECT_ID` to the Microsoft Clarity project ID to enable Clarity. It loads once and only after the same analytics opt-in.
- `npm run build` generates `public/sitemap.xml`, prerenders public and noindex utility routes, and writes `reports/seo-audit.md`. After verifying the production domain, submit `https://<production-origin>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Run `npm run seo:audit` after a production build to refresh the static audit. Use PageSpeed Insights or Lighthouse against the deployed site for performance data; the local audit does not claim Core Web Vitals results.

---

## 7. How to Update Content & Data

All corporate content is decoupled from layout components into centralized, typed files:
- **Services:** Edit `src/data/services.ts`
- **Products:** Edit `src/data/products.ts`
- **Portfolio Projects:** Edit `src/data/projects.ts`
- **Navigation Links:** Edit `src/data/navigation.ts`
- **AI Knowledge Base:** Edit `src/features/ai/knowledge/yalvenKnowledge.ts`
- **Branding Assets:** Replace images in `public/logo/`

---

## 8. Vercel Deployment

This project is optimized for deployment on **Vercel** as a static single-page application with optional serverless functions:

1. Push this repository to GitHub or GitLab.
2. Import the project in the [Vercel Dashboard](https://vercel.com).
3. The build settings will be automatically detected:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. *(Optional)* Configure environment variables for transactional contact emails in the Vercel Project Settings:
   - `RESEND_API_KEY`: Your Resend API key (e.g. `re_...`)
   - `CONTACT_RECIPIENT_EMAIL`: Inbound team email (e.g. `contact@yazhven.com`)
   - `CONTACT_SENDER_EMAIL`: Verified sender address (e.g. `enquiries@yazhven.com`)

If no email credentials are provided, `/api/contact` safely operates in validated demonstration mode and truthfully informs the client that credentials are unconfigured.

---

## 9. License

Copyright © 2026 Yazhven Technologies. All rights reserved.
