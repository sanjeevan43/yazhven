import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useViewportProfile } from '../../hooks/useViewportProfile';
import { HeroScene } from '../three/HeroScene';

interface HeroLogoRevealProps {
  scrollProgress?: number;
  revealKey?: number;
  interactive3D?: boolean;
}

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-hero 3D depth overlay synchronized with the 1080p 3D logo reveal video.
 * Frames the video across phones, tablets, laptops, and desktops, and optionally
 * switches into live interactive Three.js 3D sculpture inspection mode.
 */
export const HeroLogoReveal: React.FC<HeroLogoRevealProps> = ({
  scrollProgress = 0,
  revealKey = 0,
  interactive3D = false,
}) => {
  const prefersReduced = useReducedMotion();
  const viewport = useViewportProfile();
  const isDesktop = viewport.tier === 'laptop' || viewport.tier === 'desktop';
  const sweepRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (prefersReduced || !sweepRef.current) return;

    const tween = gsap.fromTo(
      sweepRef.current,
      { xPercent: -120, opacity: 0 },
      {
        xPercent: 145,
        opacity: 0.38,
        duration: 1.5,
        delay: 0.35,
        ease: 'power2.inOut',
      },
    );

    return () => {
      tween.kill();
    };
  }, [prefersReduced, revealKey]);

  const fallbackStage = (
    <div
      key={`fallback-reveal-${revealKey}`}
      className="pointer-events-none absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[7%]"
    >
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 0.92 }
            : { opacity: 0, scale: 0.68, clipPath: 'inset(0% 50% 0% 50%)' }
        }
        animate={{ opacity: 0.95, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.15, ease: REVEAL_EASE }}
      >
        <img
          src="/logo/yazhven-sculpture.png"
          alt="Yazhven Technologies 3D Logo"
          width={1015}
          height={536}
          loading="eager"
          decoding="async"
          className="h-44 sm:h-60 lg:h-72 w-auto object-contain drop-shadow-[0_24px_60px_rgba(34,211,238,0.45)] select-none"
        />
      </motion.div>
    </div>
  );

  return (
    <div
      aria-label="Full Hero 3D Logo Reveal"
      data-device-tier={viewport.tier}
      className="absolute inset-0 z-[2] w-full h-full overflow-hidden pointer-events-none"
    >
      {/* Dynamic Video-Pixel-Tinted Cyan & Obsidian Aura */}
      <motion.div
        key={`glow-${revealKey}`}
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 0.8, scale: 1 } : { opacity: 0, scale: 0.78 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 1.3, ease: REVEAL_EASE }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(var(--video-accent-rgb, 34, 211, 238), 0.16) 0%, rgba(11, 15, 20, 0) 58%)',
        }}
      />

      {/* Full-Hero Expanding Vector Aperture Ring aligned with the video center */}
      <svg
        key={`aperture-${revealKey}`}
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="yazhvenFullHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#E2E8F0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <motion.circle
          cx={600}
          cy={360}
          r={isDesktop ? 285 : 220}
          fill="none"
          stroke="url(#yazhvenFullHeroGrad)"
          strokeWidth="1.2"
          strokeDasharray="8 10"
          initial={prefersReduced ? { pathLength: 1, opacity: 0.28 } : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.34 }}
          transition={{ duration: 1.3, ease: REVEAL_EASE }}
        />
      </svg>

      {/* Optional Interactive Three.js 3D Sculpture Overlay Mode */}
      {mounted && interactive3D && (
        <div className="pointer-events-auto absolute inset-0 bg-[#1E1B4B]/70 backdrop-blur-[2px]">
          <HeroScene
            scrollProgress={scrollProgress}
            hideBadge
            interactiveControls
            sculptureOffsetX={isDesktop ? 1.15 : 0}
            sculptureScale={isDesktop ? 1.18 : 0.84}
            revealKey={revealKey}
            fallback={fallbackStage}
            className="relative w-full h-full select-none overflow-hidden"
          />
        </div>
      )}

      {/* GSAP Full-Hero Chrome/Cyan Atmospheric Light Sweep */}
      {!prefersReduced && (
        <div
          ref={sweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-sky-200/15 to-transparent"
        />
      )}
    </div>
  );
};
