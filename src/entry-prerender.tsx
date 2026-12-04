import React from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Routes } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { AIEngineProvider } from './features/ai';
import { setSsrMetaTarget, CapturedPageMeta } from './hooks/usePageMeta';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ProcessPage } from './pages/ProcessPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { TeamPage } from './pages/TeamPage';
import { PricingPage } from './pages/PricingPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FAQPage } from './pages/FAQPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { CareersPage } from './pages/CareersPage';
import { PrivacyPolicyPage, TermsPage, CookiePolicyPage } from './pages/LegalPages';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { AssistantPage } from './pages/AssistantPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function renderRouteHtml(url: string): { html: string; meta: CapturedPageMeta } {
  const captured: CapturedPageMeta = {
    title: 'Yazhven Technologies | Software & AI Development Studio',
    description:
      'Custom websites from ₹6,000, web & mobile apps, and privacy-first in-browser AI. Fast software built for growing businesses in India.',
  };

  setSsrMetaTarget(captured);
  try {
    const html = renderToString(
      <StaticRouter location={url}>
        <AIEngineProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/technologies" element={<TechnologiesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/client-portal" element={<ClientPortalPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AIEngineProvider>
      </StaticRouter>,
    );
    return { html, meta: captured };
  } finally {
    setSsrMetaTarget(null);
  }
}
