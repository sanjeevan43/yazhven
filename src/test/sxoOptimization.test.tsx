import { describe, it, expect, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AIEngineProvider } from '../features/ai';
import { HomePage } from '../pages/HomePage';
import { ServiceDetailPage } from '../pages/ServiceDetailPage';
import { ContactPage } from '../pages/ContactPage';
import { ClientPortalPage } from '../pages/ClientPortalPage';
import {
  getDeviceCategory,
  getPhoneEnquiryHref,
  getTrafficSourceCategory,
  getWhatsAppEnquiryUrl,
} from '../lib/conversion';
import {
  SXO_EXPERIMENTS,
  evaluateExperimentStatus,
  getExperimentCopy,
  getExperimentVariant,
} from '../lib/abTesting';

describe('SXO Master Implementation: CRO, Funnel, Accessibility & Experiment Framework', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders clear above-the-fold primary CTA, secondary portfolio CTA, and floating Yazhven AI assistant on HomePage', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const consultLinks = screen.getAllByRole('link', { name: /Talk to Us, It's Free/i });
    expect(
      consultLinks.some((el) => el.getAttribute('href') === '/contact?source=hero&mode=consultation'),
    ).toBe(true);
    expect(screen.getByRole('link', { name: /See What We've Built/i })).toHaveAttribute('href', '/work');
    expect(screen.getByText('You own everything we build')).toBeInTheDocument();
    expect(screen.getByText('Your data never leaves your control')).toBeInTheDocument();
    expect(screen.getByText('Clear pricing, no surprises')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Open Yazhven AI Assistant/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Book Consultation/i })).toHaveAttribute(
      'href',
      '/contact?mode=consultation',
    );
  });

  it('displays transparent starting INR pricing guidance and dual quote/consultation CTAs on ServiceDetailPage', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/services/website-development']}>
          <Routes>
            <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(screen.getByText(/Packages starting at ₹6,000/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Get a Website Quote/i })[0]).toHaveAttribute(
      'href',
      '/contact?service=Website%20Development&mode=quotation',
    );
    expect(screen.getByRole('link', { name: /^Book Consultation$/i })).toHaveAttribute(
      'href',
      '/contact?service=Website%20Development&mode=consultation',
    );
  });

  it('supports Project Enquiry, Request Quotation, Book Consultation modes and ARIA error links on ContactPage', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/contact?mode=consultation']}>
          <ContactPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const consultButton = screen.getByRole('button', { name: /Book Consultation/i });
    expect(consultButton).toHaveAttribute('aria-pressed', 'true');

    const quoteButton = screen.getByRole('button', { name: /Request Quotation/i });
    fireEvent.click(quoteButton);
    expect(quoteButton).toHaveAttribute('aria-pressed', 'true');

    // Submit empty form to confirm accessible inline ARIA validation
    fireEvent.click(screen.getByRole('button', { name: /Send Project Enquiry/i }));
    const nameInput = screen.getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAttribute('aria-describedby', 'name-error');
    expect(screen.getByText(/Full name must be at least 2 characters\./i)).toBeInTheDocument();
  });

  it('provides accurate device/traffic classifiers and avoids fabricating unconfigured WhatsApp or phone numbers', () => {
    expect(getDeviceCategory(390)).toBe('mobile');
    expect(getDeviceCategory(820)).toBe('tablet');
    expect(getDeviceCategory(1440)).toBe('desktop');

    expect(getTrafficSourceCategory('https://www.google.co.in/', '')).toBe('organic_search');
    expect(getTrafficSourceCategory('https://chatgpt.com/', '')).toBe('ai_search');
    expect(getTrafficSourceCategory('', '')).toBe('direct');

    expect(getWhatsAppEnquiryUrl('Hello', '')).toBeNull();
    expect(getWhatsAppEnquiryUrl('Hello', '+91 98765 43210')).toBe(
      'https://wa.me/919876543210?text=Hello',
    );

    expect(getPhoneEnquiryHref('')).toBeNull();
    expect(getPhoneEnquiryHref('+91 98765 43210')).toBe('tel:+919876543210');
  });

  it('enforces minimum sample guardrails in the A/B testing framework without declaring fake winners', () => {
    expect(Object.keys(SXO_EXPERIMENTS)).toEqual([
      'hero-primary-cta',
      'hero-subheadline-focus',
      'contact-form-intro',
    ]);
    expect(getExperimentVariant('hero-primary-cta')).toBe('A');
    expect(getExperimentCopy('hero-primary-cta').text).toBe("Talk to Us, It's Free");

    const earlyEval = evaluateExperimentStatus(25, 4, 25, 9, 100);
    expect(earlyEval.sampleReady).toBe(false);
    expect(earlyEval.status).toBe('Insufficient Data — Collecting Baseline');

    const matureEval = evaluateExperimentStatus(150, 12, 150, 24, 100);
    expect(matureEval.sampleReady).toBe(true);
    expect(matureEval.status).toBe('Variant B Outperforming (Review GA4)');
  });

  it('exposes the SXO & A/B Tests internal dashboard cleanly inside noindex ClientPortalPage', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <ClientPortalPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText('client@company.com'), {
      target: { value: 'founder@yazhven.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Open Workspace Preview/i }));
    fireEvent.click(screen.getByRole('button', { name: /SXO & A\/B Tests/i }));
    expect(screen.getByText(/SXO Conversion Experiments & A\/B Framework/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Insufficient Data — Collecting Baseline/i).length).toBeGreaterThanOrEqual(3);
  });
});
