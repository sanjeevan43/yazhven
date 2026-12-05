export const ANALYTICS_CONSENT_EVENT = 'yazhven:analytics-consent-change';
const ANALYTICS_CONSENT_KEY = 'yazhven.analytics-consent';

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, granted ? 'granted' : 'denied');
  } catch {
    // Analytics remains disabled when preference storage is unavailable.
  }
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT));
}

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
  }
}

/** Load Microsoft Clarity only when a project ID is configured and consent exists. */
export function loadMicrosoftClarity(): void {
  const projectId = import.meta.env.VITE_CLARITY_PROJECT_ID?.trim();
  if (!projectId || typeof document === 'undefined' || document.querySelector('[data-clarity-script]')) return;

  const clarityFn: NonNullable<Window['clarity']> = (...args: unknown[]) => {
    const queue = clarityFn.q || [];
    queue.push(args);
    clarityFn.q = queue;
  };
  window.clarity = clarityFn;
  updateMicrosoftClarityConsent(true);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
  script.setAttribute('data-clarity-script', 'true');
  document.head.appendChild(script);
}

export function updateMicrosoftClarityConsent(granted: boolean): void {
  window.clarity?.('consentv2', {
    ad_Storage: 'denied',
    analytics_Storage: granted ? 'granted' : 'denied',
  });
}
