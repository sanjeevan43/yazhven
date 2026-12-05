import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
);
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })),
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage })),
);
const TechnologiesPage = lazy(() =>
  import('./pages/TechnologiesPage').then((m) => ({ default: m.TechnologiesPage })),
);
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage })),
);
const TeamPage = lazy(() => import('./pages/TeamPage').then((m) => ({ default: m.TeamPage })));
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })),
);
const TestimonialsPage = lazy(() =>
  import('./pages/TestimonialsPage').then((m) => ({ default: m.TestimonialsPage })),
);
const FAQPage = lazy(() => import('./pages/FAQPage').then((m) => ({ default: m.FAQPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogArticlePage = lazy(() =>
  import('./pages/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage })),
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const CareersPage = lazy(() =>
  import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })),
);
const CookiePolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.CookiePolicyPage })),
);
const ClientPortalPage = lazy(() =>
  import('./pages/ClientPortalPage').then((m) => ({ default: m.ClientPortalPage })),
);
const AssistantPage = lazy(() =>
  import('./pages/AssistantPage').then((m) => ({ default: m.AssistantPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const LocationLandingPage = lazy(() =>
  import('./pages/LocationLandingPage').then((m) => ({ default: m.LocationLandingPage })),
);

const RouteLoadingFallback = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3 bg-white">
    <Loader2 className="w-8 h-8 animate-spin text-violet-600" />
    <span className="text-xs font-semibold text-slate-300">Loading view...</span>
  </div>
);

export const AppRouter: React.FC = () => {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />

        {/* 9 Individual Dedicated Service Pages */}
        <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />

        {/* Portfolio, Products & Company Pages */}
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/technologies" element={<TechnologiesPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/team" element={<TeamPage />} />

        {/* Marketing & Customer Pages */}
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/category" element={<BlogPage />} />
        <Route path="/blog/category/:categorySlug" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Additional Business Pages */}
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/cookie-policy" element={<CookiePolicyPage />} />
        <Route path="/client-portal" element={<ClientPortalPage />} />
        <Route path="/assistant" element={<AssistantPage />} />

        {/* Regional India SEO Hub Pages */}
        <Route
          path="/software-development-company-chennai"
          element={<LocationLandingPage slug="software-development-company-chennai" />}
        />
        <Route
          path="/web-development-company-coimbatore"
          element={<LocationLandingPage slug="web-development-company-coimbatore" />}
        />
        <Route
          path="/website-development-company-bengaluru"
          element={<LocationLandingPage slug="website-development-company-bengaluru" />}
        />
        <Route
          path="/app-development-company-hyderabad"
          element={<LocationLandingPage slug="app-development-company-hyderabad" />}
        />
        <Route
          path="/software-development-company-mumbai"
          element={<LocationLandingPage slug="software-development-company-mumbai" />}
        />
        <Route
          path="/website-development-company-hosur"
          element={<LocationLandingPage slug="website-development-company-hosur" />}
        />
        <Route
          path="/it-company-delhi"
          element={<LocationLandingPage slug="it-company-delhi" />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};
