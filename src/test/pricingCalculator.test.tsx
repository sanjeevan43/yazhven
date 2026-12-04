import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AIEngineProvider } from '../features/ai';
import { PricingPage } from '../pages/PricingPage';
import { ContactPage } from '../pages/ContactPage';
import {
  buildCustomQuoteQuery,
  calculatePricingEstimate,
  clampFeatureQuantity,
  DEFAULT_CALCULATOR_SELECTION,
  formatINR,
} from '../lib/pricingCalculator';

describe('Pricing Calculator Logic & Currency Formatting', () => {
  it('formats Indian Rupees accurately and guards negative or duplicate selections', () => {
    expect(formatINR(16000)).toBe('₹16,000');
    expect(formatINR(1000)).toBe('₹1,000');
    expect(clampFeatureQuantity(-5)).toBe(0);
    expect(clampFeatureQuantity(3.7)).toBe(3);

    const deduped = calculatePricingEstimate({
      projectTypeId: 'basic-business-website',
      selectedFeatureIds: ['whatsapp-integration', 'whatsapp-integration', 'contact-form'],
      quantities: {},
      maintenanceId: 'support-30-days',
    });
    expect(deduped.lineItems).toHaveLength(2);
    expect(deduped.estimatedTotal).toBe(7000);
  });

  it('matches the exact worked example totaling ₹16,000', () => {
    const estimate = calculatePricingEstimate({
      projectTypeId: 'basic-business-website',
      selectedFeatureIds: [
        'additional-page',
        'custom-ui-ux',
        'whatsapp-integration',
        'contact-form',
        'basic-seo',
      ],
      quantities: {
        'additional-page': 3,
      },
      maintenanceId: 'maintenance-3-months',
    });

    expect(estimate.basePrice).toBe(6000);
    expect(estimate.featuresSubtotal).toBe(8000);
    expect(estimate.maintenanceCost).toBe(2000);
    expect(estimate.estimatedTotal).toBe(16000);

    const query = buildCustomQuoteQuery(estimate);
    expect(query).toContain('quoteTotal=%E2%82%B916%2C000');
  });
});

describe('PricingPage Interactive Experience & Contact Quote Prefill', () => {
  it('renders ready-made packages without billing toggles, all 4 web app tiers, optional services, and 10 FAQs', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter>
          <PricingPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Transparent Pricing\.\s*Powerful Digital Solutions\./i,
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText(/Monthly \/ Yearly/i)).not.toBeInTheDocument();
    expect(screen.getByText('₹6,000–₹10,000')).toBeInTheDocument();
    expect(screen.getAllByText('₹15,000–₹20,000')).toHaveLength(2);
    expect(screen.getByText('₹25,000–₹30,000')).toBeInTheDocument();
    expect(screen.getByText('Most Popular')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get Started/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Choose Professional/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Choose Premium/i })).toBeInTheDocument();

    expect(screen.getByText('Enterprise Solutions')).toBeInTheDocument();
    expect(screen.getByText('Custom Quotation')).toBeInTheDocument();
    expect(screen.getAllByText('Contact for pricing').length).toBeGreaterThanOrEqual(4);
    expect(screen.getByText(/How do I start my project\?/i)).toBeInTheDocument();
  });

  it('updates live total interactively, resets cleanly, and sends custom quote details to ContactPage', async () => {
    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/pricing']}>
          <Routes>
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const totalEl = screen.getByTestId('calculator-estimated-total');
    expect(totalEl).toHaveTextContent(formatINR(calculatePricingEstimate(DEFAULT_CALCULATOR_SELECTION).basePrice));

    // Toggle Additional page (qty 1 -> increase to 3)
    fireEvent.click(screen.getByRole('checkbox', { name: /Additional page/i }));
    const incBtn = screen.getByRole('button', { name: /Increase Additional page quantity/i });
    fireEvent.click(incBtn);
    fireEvent.click(incBtn);
    expect(screen.getByTestId('qty-additional-page')).toHaveTextContent('3');

    // Select worked example features
    fireEvent.click(screen.getByRole('checkbox', { name: /Custom UI\/UX design/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /WhatsApp integration/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Contact form/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Basic SEO/i }));
    fireEvent.click(screen.getByRole('radio', { name: /3 months maintenance/i }));

    // Mutually exclusive maintenance check: switching to 6 months then back to 3 months
    fireEvent.click(screen.getByRole('radio', { name: /6 months maintenance/i }));
    expect(screen.getByRole('radio', { name: /6 months maintenance/i })).toBeChecked();
    expect(screen.getByRole('radio', { name: /3 months maintenance/i })).not.toBeChecked();
    fireEvent.click(screen.getByRole('radio', { name: /3 months maintenance/i }));

    // Click Reset then verify clean restore, then re-pick Custom UI/UX + Reset check
    fireEvent.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(screen.getByTestId('qty-additional-page')).toHaveTextContent('0');

    // Re-apply sample features and navigate via Get My Custom Quote
    fireEvent.click(screen.getByRole('checkbox', { name: /Custom UI\/UX design/i }));
    fireEvent.click(screen.getByRole('radio', { name: /3 months maintenance/i }));
    fireEvent.click(screen.getByRole('button', { name: /Get My Custom Quote/i }));

    expect(
      await screen.findByText(/Custom Calculator Estimate Attached/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Est\. ₹11,000/i)).toBeInTheDocument();
    expect(
      (screen.getByLabelText(/Project Requirements/i) as HTMLTextAreaElement).value,
    ).toContain('Custom UI/UX design');
  }, 15000);
});

