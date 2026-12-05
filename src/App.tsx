import React, { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AIEngineProvider } from './features/ai';
import { AppRouter } from './router';

const FirebaseAnalyticsTracker: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import('./lib/firebase').then(({ logFirebasePageView }) =>
        logFirebasePageView(`${pathname}${search}`),
      );
    }, 1500);
    return () => window.clearTimeout(timer);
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
