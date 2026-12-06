import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useViewportProfile } from '../../hooks/useViewportProfile';

interface BackgroundVideoProps {
  src?: string;
  poster?: string;
  replaySignal?: number;
  className?: string;
  children?: React.ReactNode;
}

export const YAZHVEN_HERO_VIDEO_URL = '/video/yazhven-logo-reveal.mp4';
export const YAZHVEN_HERO_VIDEO_MOBILE_URL = '/video/yazhven-logo-reveal-mobile.mp4';
export const YAZHVEN_HERO_VIDEO_POSTER = '/posters/hero-video-poster.webp';
export const YAZHVEN_HERO_VIDEO_MOBILE_POSTER = '/posters/hero-video-poster-mobile.webp';

interface DynamicPalette {
  baseRgb: string;
  accentRgb: string;
}

const DEFAULT_PALETTE: DynamicPalette = {
  baseRgb: '11, 15, 20',
  accentRgb: '34, 211, 238',
};

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  src,
  poster,
  replaySignal = 0,
  className = '',
  children,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [palette, setPalette] = useState<DynamicPalette>(DEFAULT_PALETTE);
  const prefersReducedMotion = useReducedMotion();
  const viewport = useViewportProfile();

  const isCompactPortrait =
    viewport.isPortrait && (viewport.tier === 'phone' || viewport.tier === 'tablet');

  const resolvedSrc =
    src ??
    (isCompactPortrait
      ? YAZHVEN_HERO_VIDEO_MOBILE_URL
      : YAZHVEN_HERO_VIDEO_URL);

  const resolvedPoster =
    poster ??
    (isCompactPortrait
      ? YAZHVEN_HERO_VIDEO_MOBILE_POSTER
      : YAZHVEN_HERO_VIDEO_POSTER);

  // Ensure muted + inline attributes are enforced immediately on the DOM element for reliable mobile & desktop autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    if (video.readyState >= 1) {
      setIsLoaded(true);
    }

    const attemptPlay = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Retry once on first user pointer/touch/key gesture if browser blocked autoplay
          const resumeOnGesture = () => {
            video.muted = true;
            void video.play().catch(() => { });
            window.removeEventListener('pointerdown', resumeOnGesture);
            window.removeEventListener('touchstart', resumeOnGesture);
            window.removeEventListener('keydown', resumeOnGesture);
          };
          window.addEventListener('pointerdown', resumeOnGesture, { once: true, passive: true });
          window.addEventListener('touchstart', resumeOnGesture, { once: true, passive: true });
          window.addEventListener('keydown', resumeOnGesture, { once: true });
        });
      }
    };

    attemptPlay();
  }, [resolvedSrc]);

  // Subtle background parallax powered by GSAP ScrollTrigger (skipped on reduced-motion & tests)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      prefersReducedMotion ||
      import.meta.env.MODE === 'test' ||
      !parallaxLayerRef.current
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const layer = parallaxLayerRef.current;
    const tween = gsap.to(layer, {
      yPercent: -6,
      scale: 1.04,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: '+=900',
        scrub: 0.7,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || replaySignal === 0) return;
    try {
      video.muted = true;
      video.currentTime = 0;
      void video.play().catch(() => { });
    } catch {
      // Ignore seek errors before metadata loads
    }
  }, [replaySignal]);

  // Dynamic pixel sampling & adaptive ambient canvas (paused off-screen to avoid main-thread layout thrash)
  useEffect(() => {
    if (prefersReducedMotion || hasError) return;
    const video = videoRef.current;
    const canvas = ambientCanvasRef.current;
    if (!video || !canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d', { willReadFrequently: true });
    } catch {
      return;
    }
    if (!ctx) return;

    const { width: sampleW, height: sampleH } = viewport.sampleResolution;
    canvas.width = sampleW;
    canvas.height = sampleH;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = viewport.tier === 'phone' ? 'low' : 'medium';

    const sampleOnce = () => {
      if (typeof window !== 'undefined' && window.scrollY > window.innerHeight) return;
      if (video.readyState < 2 || video.paused) return;

      try {
        ctx!.drawImage(video, 0, 0, sampleW, sampleH);
        const frame = ctx!.getImageData(0, 0, sampleW, sampleH).data;

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;

        let maxCyanScore = -1;
        let accentR = 34;
        let accentG = 211;
        let accentB = 238;

        for (let i = 0; i < frame.length; i += 4) {
          const r = frame[i];
          const g = frame[i + 1];
          const b = frame[i + 2];
          rSum += r;
          gSum += g;
          bSum += b;
          count++;

          const cyanScore = g + b - r * 1.1;
          if (cyanScore > maxCyanScore) {
            maxCyanScore = cyanScore;
            accentR = r;
            accentG = g;
            accentB = b;
          }
        }

        if (count > 0) {
          const avgR = Math.min(38, Math.max(8, Math.round((rSum / count) * 0.38)));
          const avgG = Math.min(46, Math.max(12, Math.round((gSum / count) * 0.42)));
          const avgB = Math.min(56, Math.max(16, Math.round((bSum / count) * 0.48)));

          const nextBase = `${avgR}, ${avgG}, ${avgB}`;
          const nextAccent =
            maxCyanScore > 40 ? `${accentR}, ${accentG}, ${accentB}` : '34, 211, 238';

          setPalette({ baseRgb: nextBase, accentRgb: nextAccent });
        }
      } catch {
        // Ignore cross-origin or decode frame errors gracefully
      }
    };

    let intervalId = 0;
    const startTimer = window.setTimeout(() => {
      sampleOnce();
      intervalId = window.setInterval(sampleOnce, 1200);
    }, 1500);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [prefersReducedMotion, hasError, viewport.sampleResolution, viewport.tier]);

  return (
    <div
      data-device-tier={viewport.tier}
      className={`fixed top-0 left-0 w-full h-[100vh] h-[100svh] z-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Dynamic Obsidian Slate Fallback & Pixel-Sampled Base */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          backgroundColor: `rgb(${palette.baseRgb})`,
          backgroundImage: `radial-gradient(ellipse at 55% 45%, rgba(${palette.accentRgb}, 0.18) 0%, rgba(${palette.baseRgb}, 0.96) 58%, #070A0E 100%)`,
        }}
      />

      {/* Live Upscaled Pixel-Sampled Ambient Canvas & Video Parallax Container */}
      <div ref={parallaxLayerRef} className="absolute inset-0 will-change-transform">
        <canvas
          ref={ambientCanvasRef}
          className={`absolute inset-0 w-full h-full object-cover scale-110 blur-3xl transition-opacity duration-500 ${
            isLoaded && !hasError ? 'opacity-65' : 'opacity-0'
          }`}
        />

        {/* Primary 3D Logo Reveal Video with Device-Adaptive Resolution & Instant Autoplay */}
        {!hasError && (
          <video
            ref={videoRef}
            src={resolvedSrc}
            poster={resolvedPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={() => setIsLoaded(true)}
            onLoadedData={() => setIsLoaded(true)}
            onCanPlay={() => {
              setIsLoaded(true);
              const v = videoRef.current;
              if (v && v.paused) {
                v.muted = true;
                void v.play().catch(() => {});
              }
            }}
            onPlaying={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className="absolute inset-0 w-full h-full opacity-100 object-cover object-center"
            style={{
              transform: `translateZ(0) scale(${viewport.tier === 'phone' && !viewport.isPortrait ? 1.04 : 1})`,
            }}
          />
        )}
      </div>

      {/* Cinematic Agency Dark Overlay + Subtle Electric Violet / Sky Blue Ambient Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isCompactPortrait
            ? `linear-gradient(180deg, rgba(7, 9, 15, 0.72) 0%, rgba(7, 9, 15, 0.56) 46%, rgba(7, 9, 15, 0.86) 100%)`
            : `radial-gradient(ellipse at 22% 24%, rgba(127, 0, 255, 0.16) 0%, transparent 48%), radial-gradient(ellipse at 78% 72%, rgba(96, 207, 255, 0.12) 0%, transparent 48%), linear-gradient(180deg, rgba(7, 9, 15, 0.68) 0%, rgba(7, 9, 15, 0.52) 52%, rgba(7, 9, 15, 0.82) 100%)`,
        }}
      />

      {/* Bottom edge blend into Obsidian Slate content sections */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #07090F 0%, transparent 100%)',
        }}
      />

      {children}
    </div>
  );
};
