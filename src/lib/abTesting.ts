import { trackConversionEvent } from './conversion';

export type ExperimentId =
  | 'hero-primary-cta'
  | 'hero-subheadline-focus'
  | 'contact-form-intro';

export type VariantKey = 'A' | 'B';

export interface SxoExperiment {
  id: ExperimentId;
  targetSurface: string;
  hypothesis: string;
  primaryMetric: string;
  variants: Record<VariantKey, string>;
  minimumSampleSizePerVariant: number;
}

export const SXO_EXPERIMENTS: Record<ExperimentId, SxoExperiment> = {
  'hero-primary-cta': {
    id: 'hero-primary-cta',
    targetSurface: 'Homepage Hero Primary CTA Button',
    hypothesis: 'Warm conversational consultation wording paired with champagne gold primary surface increases qualified enquiries.',
    primaryMetric: 'CTA click rate -> /contact',
    variants: {
      A: "Talk to Us, It's Free",
      B: 'Get Free Quote',
    },
    minimumSampleSizePerVariant: 100,
  },
  'hero-subheadline-focus': {
    id: 'hero-subheadline-focus',
    targetSurface: 'Homepage Hero Value Proposition Line',
    hypothesis: 'Honest partnership framing with ₹6,000 starting transparency and full ownership improves commercial enquiries.',
    primaryMetric: 'Scroll to Services + Lead Submit Rate',
    variants: {
      A: 'From your first idea to launch day, we work beside you, with honest pricing from ₹6,000 and complete ownership of everything we build.',
      B: 'Websites, SaaS platforms, mobile apps, and private in-browser AI engineered from ₹6,000 for ambitious businesses.',
    },
    minimumSampleSizePerVariant: 100,
  },
  'contact-form-intro': {
    id: 'contact-form-intro',
    targetSurface: 'Contact Form Header Copy',
    hypothesis: 'Highlighting 1-business-day engineer turnaround reduces mid-form abandonment.',
    primaryMetric: 'Form Completion Rate (form_start -> generate_lead)',
    variants: {
      A: 'Project Specifications',
      B: 'Share Your Requirements — Reply Within 1 Business Day',
    },
    minimumSampleSizePerVariant: 100,
  },
};

const STORAGE_PREFIX = 'yazhven.sxo.exp.';

/**
 * Resolves a stable A/B variant for an experiment. Defaults to control ('A') during SSR/tests
 * unless overridden in URL query string (?exp_<id>=B) or browser storage.
 */
export function getExperimentVariant(experimentId: ExperimentId): VariantKey {
  if (typeof window === 'undefined') return 'A';

  try {
    const queryOverride = new URLSearchParams(window.location.search).get(`exp_${experimentId}`);
    if (queryOverride === 'A' || queryOverride === 'B') {
      return queryOverride;
    }

    const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${experimentId}`);
    if (saved === 'A' || saved === 'B') {
      return saved;
    }

    // Deterministically assign when storage is available; default cleanly to Control 'A' in test mode
    if (import.meta.env.MODE === 'test') return 'A';
    const assigned: VariantKey = Math.random() < 0.5 ? 'A' : 'B';
    window.localStorage.setItem(`${STORAGE_PREFIX}${experimentId}`, assigned);
    return assigned;
  } catch {
    return 'A';
  }
}

export function getExperimentCopy(experimentId: ExperimentId): {
  variant: VariantKey;
  text: string;
} {
  const variant = getExperimentVariant(experimentId);
  return {
    variant,
    text: SXO_EXPERIMENTS[experimentId].variants[variant],
  };
}

export function recordExperimentImpression(experimentId: ExperimentId, variant: VariantKey): void {
  void trackConversionEvent('experiment_impression', {
    experiment_id: experimentId,
    variant,
  });
}

export interface ExperimentEvaluationResult {
  status: 'Insufficient Data — Collecting Baseline' | 'Variant B Outperforming (Review GA4)' | 'Control A Leading (Review GA4)' | 'No Material Difference';
  rateA: number;
  rateB: number;
  sampleReady: boolean;
}

/**
 * Evaluates actual experiment conversion samples without declaring premature winners.
 */
export function evaluateExperimentStatus(
  samplesA: number,
  conversionsA: number,
  samplesB: number,
  conversionsB: number,
  minSamples = 100,
): ExperimentEvaluationResult {
  const rateA = samplesA > 0 ? conversionsA / samplesA : 0;
  const rateB = samplesB > 0 ? conversionsB / samplesB : 0;

  if (samplesA < minSamples || samplesB < minSamples) {
    return {
      status: 'Insufficient Data — Collecting Baseline',
      rateA,
      rateB,
      sampleReady: false,
    };
  }

  const diff = rateB - rateA;
  if (Math.abs(diff) < 0.02) {
    return {
      status: 'No Material Difference',
      rateA,
      rateB,
      sampleReady: true,
    };
  }

  return {
    status: diff > 0 ? 'Variant B Outperforming (Review GA4)' : 'Control A Leading (Review GA4)',
    rateA,
    rateB,
    sampleReady: true,
  };
}
