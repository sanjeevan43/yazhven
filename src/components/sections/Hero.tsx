import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mouse, ShieldCheck, Lock, IndianRupee } from 'lucide-react';
import { GlassPill } from '../ui/GlassPill';
import { MagneticButton } from '../ui/MagneticButton';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { trackConversionEvent } from '../../lib/conversion';
import { type VariantKey } from '../../lib/abTesting';

export interface HeroProps {
  primaryCtaLabel: string;
  primaryCtaVariant: VariantKey;
  subheadlineText: string;
  scrollTargetId?: string;
}

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;
const LINE_ONE_WORDS = ['We', 'build', 'not', 'a', 'website', '—'];
const LINE_TWO_LEAD_WORDS = ['we', 'build'];

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: '100% client ownership' },
  { icon: Lock, label: 'Private AI, your data stays yours' },
  { icon: IndianRupee, label: 'Transparent pricing from ₹6,000' },
];

const FILM_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.85'/%3E%3C/svg%3E")`;

/**
 * Renders subtext while highlighting ₹6,000 cleanly in #FFFFFF weight 700 when present.
 */
function renderSubtextWithHighlight(text: string): React.ReactNode {
  const token = '₹6,000';
  const index = text.indexOf(token);
  if (index === -1) return text;
  const before = text.slice(0, index);
  const after = text.slice(index + token.length);
  return (
    <>
      {before}
      <span className="font-bold text-white">{token}</span>
      {after}
    </>
  );
}

export const Hero: React.FC<HeroProps> = ({
  primaryCtaLabel,
  primaryCtaVariant,
  subheadlineText,
  scrollTargetId = 'expertise',
}) => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 45,
    active: false,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  // Gentle 20–30px slower content offset relative to scroll
  const contentY = useTransform(smoothProgress, [0, 1], [0, -26]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.12]);
  // Mild scrim deepen only as user scrolls down out of hero
  const extraScrimOpacity = useTransform(smoothProgress, [0, 1], [0, 0.35]);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setSpotlight({ x, y, active: true });
    };

    const handleLeave = () => setSpotlight((prev) => ({ ...prev, active: false }));

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced]);

  const handleScrollClick = () => {
    const target = document.getElementById(scrollTargetId);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Yazhven Technologies Hero"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 text-center"
    >
      {/* OVERLAY LAYER 1: Light scrim letting video light trails shine clearly through + max 35% edge vignette */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 54%, rgba(4, 6, 10, 0.35) 100%), linear-gradient(to bottom, rgba(4, 6, 10, 0.45) 0%, rgba(4, 6, 10, 0.20) 45%, rgba(4, 6, 10, 0.70) 100%)',
        }}
      />

      {/* OVERLAY LAYER 2: Localized soft radial legibility darkening ONLY behind center text (~60% width) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 48% at 50% 48%, rgba(4, 6, 10, 0.48) 0%, transparent 100%)',
        }}
      />

      {/* Scroll-reactive mild scrim deepening */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: extraScrimOpacity }}
          className="fixed inset-0 z-[1] pointer-events-none bg-[#07080d]"
        />
      )}

      {/* OVERLAY LAYER 3: Film-grain / noise realism overlay (3.5% opacity) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[2] pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: FILM_GRAIN_SVG }}
      />

      {/* OVERLAY LAYER 4: Subtle warm champagne cursor spotlight (desktop only) */}
      {!prefersReduced && spotlight.active && (
        <div
          aria-hidden="true"
          className="hidden md:block fixed inset-0 z-[2] pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(232, 194, 122, 0.055), transparent 68%)`,
          }}
        />
      )}

      {/* HERO FOREGROUND CONTENT (with gentle scroll parallax) */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center will-change-transform"
      >
        {/* Eyebrow Pill (typography & animation only; pill styling/layout untouched) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReduced ? 0 : 0.6, delay: 0, ease: EASE_CINEMATIC }}
          className="mb-6 sm:mb-7"
        >
          <GlassPill
            dot
            pulseDot={!prefersReduced}
            className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.80)]"
          >
            WEB · MOBILE · AI ENGINEERING
          </GlassPill>
        </motion.div>

        {/* Headline: Plus Jakarta Sans 700 (-0.03em, 1.05, clamp(38px,5.6vw,76px)) + Instrument Serif italic 400 (1.1em) shimmer */}
        <h1
          className="font-sans max-w-[900px] text-[clamp(38px,5.6vw,76px)] font-bold leading-[1.05] tracking-[-0.03em] text-white"
          style={{ textShadow: '0 2px 24px rgba(0, 0, 0, 0.45)' }}
        >
          <span className="block text-white">
            {LINE_ONE_WORDS.map((word, idx) => (
              <React.Fragment key={`l1-${word}-${idx}`}>
                <motion.span
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 24, filter: 'blur(8px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.7,
                    delay: prefersReduced ? 0 : idx * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
                {idx < LINE_ONE_WORDS.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </span>{' '}
          <span className="mt-1 sm:mt-1.5 block text-white">
            {LINE_TWO_LEAD_WORDS.map((word, idx) => (
              <React.Fragment key={`l2-${word}-${idx}`}>
                <motion.span
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 24, filter: 'blur(8px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.7,
                    delay: prefersReduced ? 0 : (LINE_ONE_WORDS.length + idx) * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>{' '}
              </React.Fragment>
            ))}
            <motion.span
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 24, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced
                  ? 0
                  : (LINE_ONE_WORDS.length + LINE_TWO_LEAD_WORDS.length) * 0.08 + 0.3,
                ease: EASE_CINEMATIC,
              }}
              className="inline-block"
            >
              <motion.span
                animate={
                  prefersReduced
                    ? undefined
                    : { backgroundPosition: ['200% 50%', '0% 50%'] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 4,
                        delay: 1.7,
                        repeat: Infinity,
                        repeatDelay: 2.2,
                        ease: 'easeInOut',
                      }
                }
                className="inline-block font-serifItalic italic font-normal text-[1.1em] bg-clip-text text-transparent pr-1.5"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, #67E8F9 0%, #A5F3FC 50%, #E0F2FE 100%)',
                  backgroundSize: '200% 100%',
                  backgroundPosition: '50% 50%',
                  textShadow:
                    '0 0 36px rgba(103, 232, 249, 0.35), 0 2px 24px rgba(0, 0, 0, 0.45)',
                }}
              >
                trust.
              </motion.span>
            </motion.span>
          </span>
        </h1>

        {/* Subtext: Plus Jakarta Sans 400, 18px, line-height 1.65, letter-spacing 0, rgba(255,255,255,.72) */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.8, delay: prefersReduced ? 0 : 0.9, ease: EASE_CINEMATIC }}
          className="mt-6 max-w-[620px] font-sans text-[18px] font-normal leading-[1.65] tracking-normal text-[rgba(255,255,255,0.72)]"
          style={{ textShadow: '0 2px 24px rgba(0, 0, 0, 0.45)' }}
        >
          {renderSubtextWithHighlight(subheadlineText)}
        </motion.p>

        {/* Magnetic CTA Row (fade up at 1.1s delay, animation only, no style change) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.7, delay: prefersReduced ? 0 : 1.1, ease: EASE_CINEMATIC }}
          className="mt-8 sm:mt-9 flex w-full max-w-sm sm:max-w-none flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5"
        >
          <MagneticButton
            to="/contact?source=hero&mode=consultation"
            variant="gold"
            onClick={() =>
              void trackConversionEvent('cta_click', {
                cta_label: primaryCtaLabel,
                cta_location: 'hero_primary',
                experiment_variant: primaryCtaVariant,
              })
            }
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </MagneticButton>

          <MagneticButton
            to="/work"
            variant="glass"
            onClick={() =>
              void trackConversionEvent('cta_click', {
                cta_label: 'Explore Our Work',
                cta_location: 'hero_secondary',
              })
            }
          >
            <span>Explore Our Work</span>
          </MagneticButton>
        </motion.div>

        {/* Slim Liquid-Glass Trust Strip (Gold icons, warm muted text) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.82, ease: EASE_CINEMATIC }}
          className="mt-8 sm:mt-10 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 rounded-2xl sm:rounded-full border border-white/[0.10] bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-[rgba(245,241,232,0.68)] backdrop-blur-[12px]"
        >
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.label}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-3 w-px bg-white/15"
                  />
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-[#E8C27A]" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              </React.Fragment>
            );
          })}
        </motion.div>

        {/* Minimal Mouse + Animated Thin Gold Line Indicator */}
        <motion.button
          type="button"
          onClick={handleScrollClick}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.95 }}
          aria-label="Scroll to next section"
          className="mt-10 sm:mt-12 inline-flex flex-col items-center gap-2 text-[#F5F1E8]/60 hover:text-[#E8C27A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] rounded-full p-1.5"
        >
          <Mouse className="w-4 h-4" aria-hidden="true" />
          <span className="relative h-7 w-px overflow-hidden bg-white/15" aria-hidden="true">
            {!prefersReduced && (
              <motion.span
                animate={{ y: [-10, 28] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="block h-3.5 w-px bg-gradient-to-b from-transparent via-[#E8C27A] to-transparent"
              />
            )}
          </span>
        </motion.button>
      </motion.div>

      {/* Smooth bottom fade into #07080d edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#07080d]/90 to-transparent"
      />
    </section>
  );
};
