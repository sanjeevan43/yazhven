import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ANALYTICS_CONSENT_EVENT,
  hasAnalyticsConsent,
  setAnalyticsConsent,
} from '../lib/analyticsConsent';

describe('optional analytics consent', () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('defaults to disabled and persists an explicit opt-in', () => {
    expect(hasAnalyticsConsent()).toBe(false);
    setAnalyticsConsent(true);
    expect(hasAnalyticsConsent()).toBe(true);
  });

  it('dispatches preference changes and allows opt-out', () => {
    const listener = vi.fn();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, listener);

    setAnalyticsConsent(true);
    setAnalyticsConsent(false);

    expect(listener).toHaveBeenCalledTimes(2);
    expect(hasAnalyticsConsent()).toBe(false);
    window.removeEventListener(ANALYTICS_CONSENT_EVENT, listener);
  });
});
