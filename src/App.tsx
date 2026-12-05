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
