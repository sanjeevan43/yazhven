import { hasAnalyticsConsent } from './analyticsConsent';

const AI_REFERRAL_PLATFORMS: { match: string; platform: string }[] = [
  { match: 'chatgpt.com', platform: 'ChatGPT Search' },
  { match: 'chat.openai.com', platform: 'ChatGPT' },
  { match: 'perplexity.ai', platform: 'Perplexity' },
  { match: 'gemini.google.com', platform: 'Google Gemini' },
  { match: 'copilot.microsoft.com', platform: 'Microsoft Copilot' },
  { match: 'claude.ai', platform: 'Claude' },
  { match: 'you.com', platform: 'You.com' },
  { match: 'phind.com', platform: 'Phind' },
  { match: 'kagi.com', platform: 'Kagi' },
];

export type DeviceCategory = 'mobile' | 'tablet' | 'desktop';
export type TrafficSourceCategory = 'ai_search' | 'organic_search' | 'referral' | 'direct';

/**
 * Identifies whether a session originated from an AI answer or discovery platform.
 */
export function detectAiReferralSource(referrer: string, search: string): string | null {
  try {
    if (search) {
      const params = new URLSearchParams(search);
      const utmSource = (params.get('utm_source') || '').toLowerCase();
      for (const entry of AI_REFERRAL_PLATFORMS) {
        if (utmSource.includes(entry.match.split('.')[0]) || utmSource.includes(entry.match)) {
          return entry.platform;
        }
      }
    }
    if (referrer) {
      const host = new URL(referrer).hostname.toLowerCase();
      for (const entry of AI_REFERRAL_PLATFORMS) {
        if (host === entry.match || host.endsWith(`.${entry.match}`)) {
          return entry.platform;
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Classifies current viewport width into mobile, tablet, or desktop without PII.
 */
export function getDeviceCategory(width?: number): DeviceCategory {
  const w =
    typeof width === 'number'
      ? width
      : typeof window !== 'undefined'
        ? window.innerWidth
        : 1280;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

/**
 * Classifies session referral traffic source cleanly for SXO reporting.
 */
export function getTrafficSourceCategory(referrer = '', search = ''): TrafficSourceCategory {
  if (detectAiReferralSource(referrer, search)) return 'ai_search';
  try {
    if (referrer) {
      const host = new URL(referrer).hostname.toLowerCase();
      if (/google\.|bing\.com|duckduckgo\.com|yahoo\.com|yandex\.|baidu\.com/.test(host)) {
        return 'organic_search';
      }
      return 'referral';
    }
  } catch {
    return 'direct';
  }
  return 'direct';
}

export type ConversionEventName =
  | 'generate_lead'
  | 'quote_request'
  | 'whatsapp_click'
  | 'email_click'
  | 'phone_click'
  | 'service_enquiry'
  | 'ai_referral_visit'
  | 'cta_click'
  | 'form_start'
  | 'form_abandonment'
  | 'experiment_impression';

/**
 * Fires privacy-compliant GA4 conversion & SXO behaviour events only when analytics consent is active.
 * Never logs personal form text (name, email, phone, message).
 */
export async function trackConversionEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number> = {},
): Promise<void> {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test' || !hasAnalyticsConsent()) {
    return;
  }

  const enrichedParams: Record<string, string | number> = {
    device_category: getDeviceCategory(),
    traffic_source: getTrafficSourceCategory(
      typeof document !== 'undefined' ? document.referrer : '',
      window.location.search,
    ),
    ...params,
  };

  try {
    window.clarity?.('event', `${eventName}:${String(enrichedParams.service_type || enrichedParams.cta_label || 'site')}`);
    const [{ logEvent }, { initFirebaseAnalytics }] = await Promise.all([
      import('firebase/analytics'),
      import('./firebase'),
    ]);
    const analytics = await initFirebaseAnalytics();
    if (!analytics) return;
    if (eventName === 'generate_lead') {
      logEvent(analytics, 'generate_lead', enrichedParams);
    } else {
      logEvent(analytics, eventName, enrichedParams);
    }
  } catch {
    // Analytics errors never block user conversion actions
  }
}

/**
 * Tracks anonymized form abandonment metadata (zero PII fields recorded).
 */
export async function trackFormAbandonment(
  serviceType: string,
  fieldsTouchedCount: number,
  enquiryMode: string,
): Promise<void> {
  await trackConversionEvent('form_abandonment', {
    service_type: serviceType,
    fields_touched_count: fieldsTouchedCount,
    enquiry_mode: enquiryMode,
  });
}

/**
 * Returns a pre-filled WhatsApp chat URL when VITE_WHATSAPP_NUMBER is configured.
 * Avoids inventing placeholder phone numbers when unconfigured.
 */
export function getWhatsAppEnquiryUrl(message: string, rawOverride?: string): string | null {
  const raw = (rawOverride ?? import.meta.env.VITE_WHATSAPP_NUMBER)?.trim();
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns a clean tel: click-to-call URL when VITE_PHONE_NUMBER is configured.
 * Never fabricates phone numbers when unconfigured.
 */
export function getPhoneEnquiryHref(rawOverride?: string): string | null {
  const raw = (rawOverride ?? import.meta.env.VITE_PHONE_NUMBER)?.trim();
  if (!raw) return null;
  const cleaned = raw.replace(/[^\d+]/g, '');
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length < 7) return null;
  return `tel:${cleaned}`;
}
