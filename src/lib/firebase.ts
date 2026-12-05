import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import {
  getAnalytics,
  isSupported,
  logEvent,
  setAnalyticsCollectionEnabled,
  type Analytics,
} from 'firebase/analytics';
import { ANALYTICS_CONSENT_EVENT, hasAnalyticsConsent } from './analyticsConsent';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAEy1zZ_7tw5_5hqRLJjGmMVIylhboll8g',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'yazhven-f7ec8.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'yazhven-f7ec8',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'yazhven-f7ec8.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '995474547768',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:995474547768:web:9f9f1f021578ecf95fb2cd',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-DRW87EX5M1',
};

let cachedApp: FirebaseApp | null = null;
let cachedAnalytics: Analytics | null = null;
let analyticsInitPromise: Promise<Analytics | null> | null = null;
let analyticsConsentListenerAdded = false;

/**
 * Returns the singleton Firebase App instance.
 */
export function getFirebaseApp(): FirebaseApp {
  if (cachedApp) return cachedApp;
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
}

/**
 * Initializes Firebase Analytics safely in supported browser environments.
 */
export function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return Promise.resolve(null);
  }
  if (cachedAnalytics) return Promise.resolve(cachedAnalytics);
  if (analyticsInitPromise) return analyticsInitPromise;

  analyticsInitPromise = isSupported()
    .then((supported) => {
      if (!supported) return null;
      cachedAnalytics = getAnalytics(getFirebaseApp());
      setAnalyticsCollectionEnabled(cachedAnalytics, hasAnalyticsConsent());
      if (!analyticsConsentListenerAdded) {
        window.addEventListener(ANALYTICS_CONSENT_EVENT, () => {
          if (cachedAnalytics) setAnalyticsCollectionEnabled(cachedAnalytics, hasAnalyticsConsent());
        });
        analyticsConsentListenerAdded = true;
      }
      return cachedAnalytics;
    })
    .catch(() => null);

  return analyticsInitPromise;
}

/**
 * Records an SPA page_view event when Firebase Analytics is active.
 */
export async function logFirebasePageView(path: string, title?: string): Promise<void> {
  const analytics = await initFirebaseAnalytics();
  if (!analytics) return;
  try {
    logEvent(analytics, 'page_view', {
      page_path: path,
      page_title: title || (typeof document !== 'undefined' ? document.title : undefined),
    });
  } catch {
    // Ignore analytics transport errors gracefully
  }
}

export const firebaseApp = getFirebaseApp();

