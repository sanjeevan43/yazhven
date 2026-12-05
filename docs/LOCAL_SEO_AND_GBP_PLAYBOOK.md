# Yazhven Technologies — Local SEO & Google Business Profile Master Playbook

> **Policy Statement:** Yazhven Technologies is based in **Tamil Nadu, India** and serves clients across India cleanly via direct remote engineering sprints. No fake branch street addresses, no mass-generated city doorway pages, no fabricated customer reviews, and no guaranteed Google Maps rankings are claimed here.

---

## 1. Local SEO Audit Summary
- **Canonical Architecture & Clean Redirects:** `firebase.json` enforces HTTPS, `cleanUrls: true`, `trailingSlash: false`, plus HTTP `301` redirects from common regional aliases (`/website-development-company-bangalore`, `/software-development-company-bangalore`, `/software-company-coimbatore`) cleanly onto canonical pages without duplicate content.
- **Location Coverage (`/services` -> Regional Hubs):**
  - 7 dedicated, non-duplicated regional landing pages: Chennai, Coimbatore, Bengaluru, Hyderabad, Mumbai, Hosur, and Delhi NCR (`/it-company-delhi`).
  - Honest statewide Tamil Nadu & India remote city index across Madurai, Salem, Tiruchirappalli, Erode, Tiruppur, Vellore, Karaikudi, Pune, Noida, Gurugram, Kolkata, Kochi, Thiruvananthapuram, Ahmedabad, Jaipur, Visakhapatnam, Mangaluru, and Mysuru.
- **Schema Markup (`index.html` & `LocationLandingPage.tsx`):**
  - Root `Organization` + `ProfessionalService` (`@id: .../#organization`) includes genuine `PostalAddress` (`Tamil Nadu`, `IN`), `OpeningHoursSpecification` (`Monday`–`Friday`, `09:00–18:00` IST), `areaServed`, verified `sameAs`, and `OfferCatalog`.
  - Every regional landing page injects `BreadcrumbList` + `Service` (`areaServed`: explicit `City`, `State`, and `India`) referencing `#organization`.
- **Lead & City Attribution (`LocationLandingPage.tsx` -> `ContactPage.tsx`):** Regional quote CTAs pre-select valid services, record `?city=...` context into the enquiry specification, and pass `city_region` cleanly on consent-gated GA4 `generate_lead` events.

---

## 2. Google Business Profile (GBP) Optimization Checklist

1. **Business Name:** `Yazhven Technologies` (strictly verbatim — do not stuff city keywords into the GBP title).
2. **Primary Category:** `Software company` · **Secondary Category:** `Website designer`
3. **Address vs Service Area Compliance:**
   - **Option A (Studio/Office Verified):** Enter the exact physical Tamil Nadu business address if staffed & eligible to receive clients/postcards under Google's GBP guidelines.
   - **Option B (Remote / Service-Area Business):** Hide unstaffed home address and configure **Service Areas** across **Tamil Nadu** and **India**. *(Never use a virtual coworking mailbox or fabricated city office address.)*
4. **Website URL & Contact:** `https://yazhven-f7ec8.web.app/` · `contact@yazhven.com` · Verified primary business phone.
5. **Business Hours:** Monday – Friday, `9:00 AM – 6:00 PM IST` (matching `OpeningHoursSpecification` in `index.html`).
6. **Approved 750-Character GBP Description:**
   > Yazhven Technologies is a Tamil Nadu–based software development and digital engineering company serving startups, SMEs, and enterprises across India. We build fast responsive websites (starting at ₹6,000), React & TypeScript web applications, SaaS platforms, Android & iOS mobile apps, UI/UX & 3D web experiences, and privacy-first in-browser AI assistants. Clients collaborate directly with senior engineers and retain 100% ownership of domains, hosting, and source code.
7. **Services Catalog Inside GBP:** Add all 9 core services matching `/services/*` slugs with accurate starting bands (`Basic Website ₹6,000–₹10,000`, `Professional Website ₹15,000–₹20,000`, `Web Applications ₹15,000+`).
8. **Genuine Photos:** Upload clean brand crest (`/logo/yazhven-logo.png`), real studio workstation photography (no stock clichés), and authentic architecture previews (`/images/projects/*.jpg`).
9. **Ethical Review Acquisition & Response Strategy:**
   - Invite honest reviews strictly from completed real client projects at final milestone delivery (never purchase, incentivize, or fabricate reviews).
   - **Positive Review Response Script:** *"Thank you, [Client Name]! Supporting [Company Name] with your [website / web application] from our Tamil Nadu engineering team was a pleasure. Always here whenever you want to expand features."*
   - **Constructive Review Response Script:** *"Thank you for sharing candid feedback, [Client Name]. Please email contact@yazhven.com with your project milestone reference so our lead architect can resolve this directly."*

---

## 3. Legitimate Indian Local Citations & Directory Consistency

Use the internal **Local SEO & GBP** monitor inside `/client-portal` (`noindex, nofollow`, backed by [src/lib/localSeoMonitor.ts](file:///c:/projects/yazhven/yazhven%20profile/src/lib/localSeoMonitor.ts)) and maintain identical Business Name, Tamil Nadu region/address, Phone, and Website URL across:
- **Google Business Profile** (`https://business.google.com`)
- **IndiaMART** (`https://www.indiamart.com`)
- **Justdial** (`https://www.justdial.com/Free-Listing`)
- **Sulekha Business** (`https://www.sulekha.com`)
- **Clutch & GoodFirms** (`https://clutch.co/get-listed`, `https://www.goodfirms.co/get-listed`)
- **Startup India** (`https://www.startupindia.gov.in`)

---

## 4. Local SEO Monitoring & KPI Export

- **GA4 Location Leads:** `ContactPage` tags `generate_lead` with `city_region` (populated automatically when visitors arrive from regional hubs).
- **GBP Insights + Search Console Export:** Open `/client-portal` -> **Local SEO & GBP** -> click **Export Local SEO CSV** (`yazhven-local-seo-monitor.csv`), and append monthly Search Console regional impressions/clicks alongside Google Business Profile website clicks and call clicks.
