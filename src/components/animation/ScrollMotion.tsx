import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const EDITORIAL_EASE = [0.16, 1, 0.36, 1] as const;
const SPRING_SMOOTH = { stiffness: 120, damping: 24, restDelta: 0.001 } as const;

/**
 * Continuous top scroll-progress indicator using GPU-accelerated scaleX.
 */
export const ScrollProgressBar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#6366F1] to-[#7C3AED] shadow-[0_0_12px_rgba(56,189,248,0.5)] pointer-events-none ${className}`}
    />
  );
};

/**
 * Floating "Back to Top" button revealed after scrolling past 360px.
 * Anchored bottom-left so it never overlaps the bottom-right FloatingAssistant.
 */
export const ScrollToTopButton: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          className="fixed bottom-6 left-4 sm:left-8 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-200 bg-white/95 text-violet-700 shadow-lg backdrop-blur-md transition-colors hover:border-sky-400 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

/**
 * Immediate mount reveal for above-the-fold page heroes.
 */
export const PageHeroReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (staggerDelay: number = 0.065) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.04,
    },
  }),
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.58,
      ease: EDITORIAL_EASE,
    },
  },
};

/**
 * Orchestrates staggered child entrance on scroll for grids, steps, and lists.
 */
export const StaggerGrid: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
}> = ({ children, className = '', staggerDelay = 0.065, once = true }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      custom={staggerDelay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.06 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerItemVariants}
      whileHover={{ y: -3, transition: { duration: 0.22, ease: EDITORIAL_EASE } }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Subtle scroll-linked horizontal divider line that draws left-to-right into view.
 */
export const ScrollRevealLine: React.FC<{
  className?: string;
  dark?: boolean;
}> = ({ className = '', dark = false }) => {
  const prefersReduced = useReducedMotion();
  const gradient = dark
    ? 'from-transparent via-[#38BDF8]/50 to-transparent'
    : 'from-transparent via-violet-300/60 to-transparent';

  if (prefersReduced) {
    return <div className={`h-px w-full bg-gradient-to-r ${gradient} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-center bg-gradient-to-r ${gradient} ${className}`}
    />
  );
};

/**
 * Scroll-linked vertical parallax wrapper for showcase panels, previews, and spotlights.
 */
export const ParallaxPanel: React.FC<{
  children: React.ReactNode;
  className?: string;
  offset?: number;
}> = ({ children, className = '', offset = 28 }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_SMOOTH);
  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

/**
 * Scroll-linked Hero Stage: smoothly elevates, scales, and fades hero typography
 * as the visitor scrolls into the main content sheet, paired with an interactive scroll cue.
 */
export const HeroScrollStage: React.FC<{
  children: React.ReactNode;
  scrollTargetId?: string;
  className?: string;
  ariaLabel?: string;
}> = ({ children, scrollTargetId = 'expertise', className = '', ariaLabel }) => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      prefersReduced ||
      import.meta.env.MODE === 'test' ||
      !sectionRef.current ||
      !innerRef.current
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(innerRef.current, {
        y: -48,
        opacity: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleExploreClick = () => {
    const target = document.getElementById(scrollTargetId);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} className={className} aria-label={ariaLabel}>
      <div ref={innerRef} className="w-full will-change-transform">
        {children}
      </div>

      {/* Minimal Vertical Scroll Indicator */}
      {!prefersReduced && (
        <motion.button
          type="button"
          onClick={handleExploreClick}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: EDITORIAL_EASE }}
          aria-label="Scroll to explore website sections"
          className="mt-10 sm:mt-14 inline-flex flex-col items-center gap-2.5 text-slate-400 hover:text-[#60CFFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60CFFF] rounded-full px-3 py-1"
        >
          <span className="text-[10px] font-mono font-medium uppercase tracking-[0.28em]">
            Scroll
          </span>
          <span className="relative h-8 w-px overflow-hidden bg-white/15">
            <motion.span
              animate={{ y: [-12, 32] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-3.5 w-px bg-gradient-to-b from-transparent via-[#60CFFF] to-transparent"
            />
          </span>
        </motion.button>
      )}
    </section>
  );
};

/**
 * Scroll-linked depth card: gently scales and settles into place as it enters the viewport,
 * giving featured case studies and showcase panels physical scroll momentum.
 */
export const ScrollDepthReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotateX: 5, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
      style={{ transformPerspective: 900, transformOrigin: '50% 80%' }}
      className={`${className} will-change-transform [backface-visibility:hidden]`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Dual-track scroll-scrubbed marquee band that glides horizontally in direct sync with vertical scroll.
 */
export const ScrollFlowTicker: React.FC<{
  primaryItems: string[];
  secondaryItems: string[];
  className?: string;
}> = ({ primaryItems, secondaryItems, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, restDelta: 0.001 });
  const xPrimary = useTransform(smooth, [0, 1], [32, -160]);
  const xSecondary = useTransform(smooth, [0, 1], [-160, 32]);

  const renderTrack = (items: string[], accent: 'sky' | 'violet') => (
    <div className="flex items-center gap-3 whitespace-nowrap">
      {[...items, ...items].map((label, idx) => (
        <span
          key={`${label}-${idx}`}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-mono font-semibold tracking-tight ${
            accent === 'sky'
              ? 'border-sky-200/80 bg-sky-50/70 text-slate-800'
              : 'border-violet-200/80 bg-violet-50/70 text-violet-900'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              accent === 'sky' ? 'bg-sky-500' : 'bg-violet-600'
            }`}
          />
          {label}
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`overflow-hidden border-y border-slate-200/80 bg-white py-4 select-none ${className}`}
    >
      <div className="space-y-2.5">
        {prefersReduced ? (
          <>
            {renderTrack(primaryItems, 'sky')}
            {renderTrack(secondaryItems, 'violet')}
          </>
        ) : (
          <>
            <motion.div style={{ x: xPrimary }} className="will-change-transform">
              {renderTrack(primaryItems, 'sky')}
            </motion.div>
            <motion.div style={{ x: xSecondary }} className="will-change-transform">
              {renderTrack(secondaryItems, 'violet')}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * Scroll-scrubbed horizontal flow timeline for multi-step processes.
 * Draws a glowing progress beam left-to-right as the user scrolls through the section.
 */
export const ScrollStoryTrack: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  });
  const scaleX = useSpring(scrollYProgress, SPRING_SMOOTH);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Desktop horizontal connecting beam */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-9 left-8 right-8 h-[2px] bg-slate-200 rounded-full overflow-hidden pointer-events-none"
      >
        {prefersReduced ? (
          <div className="h-full w-full bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED]" />
        ) : (
          <motion.div
            style={{ scaleX }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#0EA5E9] via-[#6366F1] to-[#7C3AED]"
          />
        )}
      </div>
      {children}
    </div>
  );
};

export interface FlowChapter {
  id: string;
  code: string;
  label: string;
}

/**
 * Floating section flow navigation rail on wide screens (xl+).
 * Highlights the active chapter as you scroll and provides smooth chapter jumps.
 */
export const SectionFlowRail: React.FC<{
  chapters: FlowChapter[];
}> = ({ chapters }) => {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? '');
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target?.id) {
          setActiveId(visibleEntry.target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Page section flow"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 16 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-2 py-3 shadow-lg backdrop-blur-md"
        >
          {chapters.map((chap) => {
            const isActive = activeId === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => jumpTo(chap.id)}
                title={`${chap.code} ${chap.label}`}
                aria-label={`Jump to ${chap.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center justify-center p-1 cursor-pointer focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'h-5 w-2 bg-gradient-to-b from-[#0EA5E9] to-[#7C3AED]'
                      : 'h-2 w-2 bg-slate-300 group-hover:bg-violet-400'
                  }`}
                />
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-md bg-[#1E1B4B] px-2.5 py-1 text-[11px] font-mono font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  {chap.code} · {chap.label}
                </span>
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
