import { hasAnalyticsConsent } from './analyticsConsent';

/**
 * Fires privacy-compliant GA4 conversion events only when analytics consent is active.
 */
export async function trackConversionEvent(
  eventName: 'generate_lead' | 'quote_request' | 'whatsapp_click' | 'service_enquiry',
  params: Record<string, string | number> = {},
): Promise<void> {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test' || !hasAnalyticsConsent()) {
    return;
  }

  try {
    const [{ logEvent }, { initFirebaseAnalytics }] = await Promise.all([
      import('firebase/analytics'),
      import('./firebase'),
    ]);
    const analytics = await initFirebaseAnalytics();
    if (!analytics) return;
    if (eventName === 'generate_lead') {
      logEvent(analytics, 'generate_lead', params);
    } else {
      logEvent(analytics, eventName, params);
    }
  } catch {
    // Analytics errors never block user conversion actions
  }
}

/**
 * Returns a pre-filled WhatsApp chat URL when VITE_WHATSAPP_NUMBER is configured.
 * Avoids inventing placeholder phone numbers when unconfigured.
 */
export function getWhatsAppEnquiryUrl(message: string): string | null {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER?.trim();
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
