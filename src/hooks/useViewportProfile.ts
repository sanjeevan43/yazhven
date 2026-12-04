import { useEffect, useState } from 'react';

export type DeviceTier = 'phone' | 'tablet' | 'laptop' | 'desktop';

export interface ViewportProfile {
  tier: DeviceTier;
  width: number;
  height: number;
  isPortrait: boolean;
  dpr: number;
  sampleResolution: { width: number; height: number };
}

function computeProfile(): ViewportProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'laptop',
      width: 1280,
      height: 800,
      isPortrait: false,
      dpr: 1,
      sampleResolution: { width: 48, height: 27 },
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isPortrait = height > width;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let tier: DeviceTier = 'desktop';
  let sampleResolution = { width: 48, height: 27 };

  if (width < 640) {
    tier = 'phone';
    sampleResolution = { width: 16, height: 9 };
  } else if (width < 1024) {
    tier = 'tablet';
    sampleResolution = { width: 24, height: 14 };
  } else if (width < 1440) {
    tier = 'laptop';
    sampleResolution = { width: 36, height: 20 };
  }

  return {
    tier,
    width,
    height,
    isPortrait,
    dpr,
    sampleResolution,
  };
}

/**
 * Tracks device tier (phone, tablet, laptop, desktop), orientation, DPR,
 * and adaptive pixel sampling resolution for responsive 3D/video rendering.
 */
export function useViewportProfile(): ViewportProfile {
  const [profile, setProfile] = useState<ViewportProfile>(() => computeProfile());

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setProfile(computeProfile());
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return profile;
}

