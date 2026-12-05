import { describe, it, expect, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AIEngineProvider } from '../features/ai';
import { ClientPortalPage } from '../pages/ClientPortalPage';
import {
  BACKLINK_CSV_HEADERS,
  computeBacklinkSummary,
  INITIAL_BACKLINK_RECORDS,
  serializeBacklinksToCsv,
} from '../lib/backlinkTracker';

describe('Off-Page SEO Backlink Tracker & CSV Export', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('serializes all 13 tracker columns cleanly to RFC-4180 CSV without fabricated active backlinks', () => {
    const csv = serializeBacklinksToCsv(INITIAL_BACKLINK_RECORDS);
    const lines = csv.trim().split('\n');
    expect(lines[0].split(',')).toHaveLength(BACKLINK_CSV_HEADERS.length);
    expect(csv).toContain('Domain Name,Website URL,Contact Details');
    expect(csv).toContain('github.com');
    expect(csv).toContain('clutch.co');
    expect(csv).toContain('Pending Submission');

    const summary = computeBacklinkSummary(INITIAL_BACKLINK_RECORDS);
    expect(summary.total).toBe(INITIAL_BACKLINK_RECORDS.length);
    expect(summary.live).toBeGreaterThanOrEqual(3);
    expect(summary.pending).toBeGreaterThanOrEqual(4);
  });

  it('renders the Backlink Tracker tab inside noindex ClientPortalPage and adds a new prospect', () => {
    render(
      <AIEngineProvider>
        <MemoryRouter initialEntries={['/client-portal']}>
          <ClientPortalPage />
        </MemoryRouter>
      </AIEngineProvider>,
    );

    const robotsMeta = document.querySelector('meta[name="robots"]');
    expect(robotsMeta?.getAttribute('content')).toBe('noindex, nofollow');

    fireEvent.change(screen.getByPlaceholderText('client@company.com'), {
      target: { value: 'ops@yazhven.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Open Workspace Preview/i }));

    fireEvent.click(screen.getByRole('button', { name: /Backlink Tracker/i }));
    expect(
      screen.getByRole('heading', { name: /Internal Off-Page SEO & Backlink Tracker/i }),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/Domain \(e\.g\. f6s\.com\)/i), {
      target: { value: 'f6s.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/https:\/\/source-url/i), {
      target: { value: 'https://www.f6s.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Add$/i }));

    expect(screen.getByText('f6s.com')).toBeInTheDocument();
  });
});
