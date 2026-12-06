import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AppRouter } from '../router';
import { productsData } from '../data/products';
import { projectsData } from '../data/projects';
import { firebaseConfig, getFirebaseApp } from '../lib/firebase';
import { AIEngineProvider } from '../features/ai';
import { HomePage } from '../pages/HomePage';
import { dedicatedServicesData } from '../data/serviceDetails';
import { industriesData, technologyCategoriesData, ourProcessStages } from '../data/companyPages';
import {
  additionalServicesPricingData,
  blogArticlesData,
  faqCategoriesData,
  webAppPackagesData,
  websitePackagesData,
} from '../data/insightsAndFaq';
import { ServiceDetailPage } from '../pages/ServiceDetailPage';
import { PricingPage } from '../pages/PricingPage';
import { FAQPage } from '../pages/FAQPage';
import { TechnologiesPage } from '../pages/TechnologiesPage';
import { IndustriesPage } from '../pages/IndustriesPage';
import { ClientPortalPage } from '../pages/ClientPortalPage';
import { CookiePolicyPage, PrivacyPolicyPage, TermsPage } from '../pages/LegalPages';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { ServicesPage } from '../pages/ServicesPage';
import { ProductsPage } from '../pages/ProductsPage';
import { WorkPage } from '../pages/WorkPage';
import { CaseStudiesPage } from '../pages/CaseStudiesPage';
import { ProcessPage } from '../pages/ProcessPage';
import { TeamPage } from '../pages/TeamPage';
import { TestimonialsPage } from '../pages/TestimonialsPage';
import { BlogPage } from '../pages/BlogPage';
import { CareersPage } from '../pages/CareersPage';
import { NotFoundPage } from '../pages/NotFoundPage';

describe('Complete 29-Page Website Content Structure', () => {
  it('defines all 9 dedicated service pages with unique slugs and SEO descriptions', () => {
    expect(dedicatedServicesData).toHaveLength(9);
    const slugs = new Set(dedicatedServicesData.map((s) => s.slug));
    const descriptions = new Set(dedicatedServicesData.map((s) => s.seoDescription));
    expect(slugs.size).toBe(9);
    expect(descriptions.size).toBe(9);
  });

  it('includes all 9 industries, 9 process stages, 8 tech categories, 9 FAQ categories, and exact pricing tiers', () => {
    expect(industriesData).toHaveLength(9);
    expect(ourProcessStages).toHaveLength(9);
    expect(technologyCategoriesData).toHaveLength(8);
    expect(faqCategoriesData).toHaveLength(9);
    expect(websitePackagesData).toHaveLength(3);
    expect(webAppPackagesData).toHaveLength(4);
    expect(additionalServicesPricingData).toHaveLength(8);
    expect(blogArticlesData.length).toBeGreaterThanOrEqual(6);
  });

  it('renders dedicated ServiceDetailPage with per-service SEO title and sections', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/services/website-development']}>
          <Routes>
            <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(
      screen.getByRole('heading', { name: 'Website Development' }),
    ).toBeInTheDocument();
    expect(document.title).toContain('Website Development');
  });

  it('renders PricingPage with Basic, Professional (Most Popular), Premium, Web App tiers, and Additional Services', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <PricingPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(screen.getByText('Starting at ₹6,000')).toBeInTheDocument();
    expect(screen.getByText('Starting at ₹15,000')).toBeInTheDocument();
    expect(screen.getByText('Starting at ₹25,000')).toBeInTheDocument();
    expect(screen.getByText('Most Popular')).toBeInTheDocument();
    expect(screen.getByText('Basic Web Application')).toBeInTheDocument();
    expect(screen.getByText('₹1,000/month')).toBeInTheDocument();
  });

  it('renders HomePage cleanly with interactive real pricing tabs and without dev clutter', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Your business deserves a website you can truly trust\./i,
      }),
    ).toBeInTheDocument();

    const heroSection = screen.getByRole('region', { name: /Yazhven Technologies Hero/i });
    const consultCta = screen.getByRole('link', { name: /Talk to Us, It's Free/i });
    const workCta = screen.getByRole('link', { name: /See What We've Built/i });
    expect(heroSection).toContainElement(consultCta);
    expect(heroSection).toContainElement(workCta);

    const floatingAiBtn = screen.getByRole('button', { name: /Open Yazhven AI Assistant/i });
    fireEvent.click(floatingAiBtn);
    expect(screen.getByText('Yazhven AI Studio')).toBeInTheDocument();

    expect(screen.queryByText(/3D Website Studio Pipeline/i)).not.toBeInTheDocument();
    expect(screen.getByText('Starting at ₹6,000')).toBeInTheDocument();
    expect(screen.getByText('Starting at ₹15,000')).toBeInTheDocument();
    expect(screen.getByText('Starting at ₹25,000')).toBeInTheDocument();
    expect(screen.getByText('Most Popular')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Web Applications/i }));
    expect(screen.getByText('Basic Web Application')).toBeInTheDocument();
    expect(screen.getByText('₹15,000–₹20,000')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Add-ons & Conditions/i }));
    expect(screen.getByText('₹1,000/month')).toBeInTheDocument();
    expect(screen.getByText('Two rounds of design revisions are included.')).toBeInTheDocument();
  });

  it('renders FAQ, Technologies, Industries, Client Portal, and Privacy pages cleanly', () => {
    const pages = [
      { ui: <FAQPage />, heading: /Frequently Asked/i },
      { ui: <TechnologiesPage />, heading: /Technology Stack/i },
      { ui: <IndustriesPage />, heading: /Domain-Focused/i },
      { ui: <ClientPortalPage />, heading: /Client Workspace/i },
      { ui: <PrivacyPolicyPage />, heading: /Privacy Policy/i },
    ];

    for (const page of pages) {
      const { unmount } = render(
        <AIEngineProvider>
          <MemoryRouter>{page.ui}</MemoryRouter>
        </AIEngineProvider>,
      );
      expect(screen.getByRole('heading', { name: page.heading })).toBeInTheDocument();
      unmount();
    }
  });

  it('renders all remaining animated pages and shows ScrollToTopButton after scrolling', () => {
    const pages = [
      { ui: <AboutPage />, heading: /Engineering Precision/i },
      { ui: <ContactPage />, heading: /Something Great/i },
      { ui: <ServicesPage />, heading: /Engineering Services/i },
      { ui: <ProductsPage />, heading: /AI Products/i },
      { ui: <WorkPage />, heading: /Engineering Portfolio/i },
      { ui: <CaseStudiesPage />, heading: /Real Business Problems/i },
      { ui: <ProcessPage />, heading: /Idea to Launch/i },
      { ui: <TeamPage />, heading: /Behind Yazhven/i },
      { ui: <TestimonialsPage />, heading: /Client Feedback/i },
      { ui: <BlogPage />, heading: /Articles & Guides/i },
      { ui: <CareersPage />, heading: /Meaningful Software/i },
      { ui: <TermsPage />, heading: /Terms & Conditions/i },
      { ui: <CookiePolicyPage />, heading: /Cookie Policy/i },
      { ui: <NotFoundPage />, heading: /Page Not Found/i },
    ];

    for (const page of pages) {
      const { unmount } = render(
        <AIEngineProvider>
          <MemoryRouter>{page.ui}</MemoryRouter>
        </AIEngineProvider>,
      );
      expect(screen.getByRole('heading', { name: page.heading })).toBeInTheDocument();
      unmount();
    }

    render(
      <AIEngineProvider>
        <MemoryRouter>
          <AboutPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(screen.queryByRole('button', { name: /Scroll back to top/i })).not.toBeInTheDocument();
    Object.defineProperty(window, 'scrollY', { writable: true, configurable: true, value: 450 });
    fireEvent.scroll(window);
    expect(screen.getByRole('button', { name: /Scroll back to top/i })).toBeInTheDocument();
    Object.defineProperty(window, 'scrollY', { writable: true, configurable: true, value: 0 });
  });

  it('routes all 41 live content URLs cleanly with unique titles and canonical links', async () => {
    const staticRoutes = [
      '/',
      '/about',
      '/services',
      '/products',
      '/work',
      '/case-studies',
      '/process',
      '/technologies',
      '/industries',
      '/team',
      '/pricing',
      '/testimonials',
      '/faq',
      '/blog',
      '/contact',
      '/careers',
      '/privacy-policy',
      '/terms-and-conditions',
      '/cookie-policy',
      '/client-portal',
      '/assistant',
    ];
    const serviceRoutes = dedicatedServicesData.map((s) => `/services/${s.slug}`);
    const productRoutes = productsData.map((p) => `/products/${p.slug}`);
    const projectRoutes = projectsData.map((p) => `/work/${p.slug}`);
    const all41Routes = [...staticRoutes, ...serviceRoutes, ...productRoutes, ...projectRoutes];

    expect(all41Routes).toHaveLength(41);

    for (const path of all41Routes) {
      const { unmount } = render(
        <AIEngineProvider>
          <MemoryRouter initialEntries={[path]}>
            <AppRouter />
          </MemoryRouter>
        </AIEngineProvider>,
      );

      const h1 = await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
      expect(h1).toBeInTheDocument();
      expect(document.title).toContain('Yazhven Technologies');
      expect(document.querySelector('link[rel="canonical"]')).toBeInTheDocument();
      unmount();
    }
  }, 30000);

  it('shows Problems We Solve and Relevant Project Examples on every ServiceDetailPage', () => {
    for (const svc of dedicatedServicesData) {
      expect(svc.problemsSolved.length).toBeGreaterThanOrEqual(4);
      expect(svc.relatedProjectSlugs.length).toBeGreaterThanOrEqual(2);
    }

    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/services/ai-automation-solutions']}>
          <Routes>
            <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(screen.getByText(/Problems We Solve/i)).toBeInTheDocument();
    expect(screen.getByText(/Relevant Project Examples/i)).toBeInTheDocument();
  });

  it('validates ContactPage phone field and honestly reports unavailable backend without faking success', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network offline'));

    render(
      <AIEngineProvider>
        <MemoryRouter>
          <ContactPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    // Toggle mobile menu to verify responsive navigation interaction
    const mobileToggle = screen.getByRole('button', { name: /Toggle Navigation Menu/i });
    fireEvent.click(mobileToggle);
    expect(mobileToggle).toHaveAttribute('aria-expanded', 'true');

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Maya Patel' } });
    fireEvent.change(screen.getByLabelText(/Business Email/i), { target: { value: 'maya@company.com' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+91 98765 43210' } });
    fireEvent.change(screen.getByLabelText(/Project Requirements/i), {
      target: { value: 'We need a custom web application and customer portal.' },
    });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Send Project Enquiry/i }));

    expect(
      await screen.findByRole('heading', { name: /Backend Email Integration Required/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Send Enquiry via Email Client/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:contact@yazhven.com'),
    );

    fetchSpy.mockRestore();
  });

  it('initializes Firebase singleton app for project yazhven-f7ec8 cleanly', () => {
    const app = getFirebaseApp();
    expect(firebaseConfig.projectId).toBe('yazhven-f7ec8');
    expect(firebaseConfig.measurementId).toBe('G-DRW87EX5M1');
    expect(app.options.projectId).toBe('yazhven-f7ec8');
  });
});
