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
 * Fires privacy-compliant GA4 conversion & AI referral events only when analytics consent is active.
 */
export async function trackConversionEvent(
  eventName:
    | 'generate_lead'
    | 'quote_request'
    | 'whatsapp_click'
    | 'service_enquiry'
    | 'ai_referral_visit',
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
