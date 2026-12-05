import React, { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AIEngineProvider } from './features/ai';
import { AppRouter } from './router';
import {
  ANALYTICS_CONSENT_EVENT,
  hasAnalyticsConsent,
  loadMicrosoftClarity,
  updateMicrosoftClarityConsent,
} from './lib/analyticsConsent';
import { detectAiReferralSource, trackConversionEvent } from './lib/conversion';

const AI_REFERRAL_SESSION_KEY = 'yazhven.ai-referral-logged';

const FirebaseAnalyticsTracker: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    let timer = 0;
    const trackWithConsent = () => {
      window.clearTimeout(timer);
      const granted = hasAnalyticsConsent();
      updateMicrosoftClarityConsent(granted);
      if (!granted) return;
      timer = window.setTimeout(() => {
        void import('./lib/firebase').then(({ logFirebasePageView }) =>
          logFirebasePageView(`${pathname}${search}`),
        );
        const aiPlatform = detectAiReferralSource(document.referrer, search);
        if (aiPlatform) {
          try {
            if (!window.sessionStorage.getItem(AI_REFERRAL_SESSION_KEY)) {
              window.sessionStorage.setItem(AI_REFERRAL_SESSION_KEY, aiPlatform);
              void trackConversionEvent('ai_referral_visit', {
                ai_platform: aiPlatform,
                landing_path: pathname,
              });
            }
          } catch {
            // Ignore sessionStorage restrictions cleanly
          }
        }
        loadMicrosoftClarity();
      }, 1500);
    };

    trackWithConsent();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, trackWithConsent);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, trackWithConsent);
    };
  }, [pathname, search]);

  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <FirebaseAnalyticsTracker />
      <AIEngineProvider>
        <AppRouter />
      </AIEngineProvider>
    </BrowserRouter>
  );
}

export default App;
