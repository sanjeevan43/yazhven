import React, { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AIEngineProvider } from './features/ai';
import { AppRouter } from './router';
import { logFirebasePageView } from './lib/firebase';

const FirebaseAnalyticsTracker: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    void logFirebasePageView(`${pathname}${search}`);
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
