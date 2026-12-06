import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ensureScrollTriggerRegistered,
  getLenisInstance,
  isTestEnvironment,
  prefersReducedMotion,
  REDUCED_MOTION_QUERY,
} from '../../lib/scroll';

export interface ScrollProgressState {
  progress: number;
  scrollY: number;
  velocity: number;
  direction: 'up' | 'down';
}

export function useReducedMotionPref(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(REDUCED_MOTION_QUERY);
    setReduced(mql.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Returns live normalized document scroll progress (0..1), scrollY, scroll
 * direction, and Lenis/window velocity using a passive scroll listener synced
 * with Lenis when active.
 */
export function useScrollProgress(): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    progress: 0,
    scrollY: 0,
    velocity: 0,
    direction: 'down',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let lastY = window.scrollY || 0;
    let rafId = 0;

    const readProgress = (velocityHint?: number) => {
      const currentY = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;
      const delta = currentY - lastY;
      const velocity =
        typeof velocityHint === 'number' ? velocityHint : delta;
      lastY = currentY;
      setState((prev) => ({
        progress,
        scrollY: currentY,
        velocity,
        direction: delta < -0.5 ? 'up' : delta > 0.5 ? 'down' : prev.direction,
      }));
    };

    const scheduleRead = (velocityHint?: number) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => readProgress(velocityHint));
    };

    const onWindowScroll = () => scheduleRead();
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', onWindowScroll, { passive: true });

    const attachLenis = () => {
      const lenis = getLenisInstance();
      if (lenis && typeof lenis.on === 'function') {
        const onLenis = (ev: { velocity?: number }) => {
          scheduleRead(ev?.velocity);
        };
        lenis.on('scroll', onLenis);
        return () => {
          if (typeof lenis.off === 'function') {
            lenis.off('scroll', onLenis);
          }
        };
      }
      return undefined;
    };

    let lenisUnsub = attachLenis();
    const onLenisReady = () => {
      lenisUnsub?.();
      lenisUnsub = attachLenis();
    };
    window.addEventListener('yazhven:lenis-ready', onLenisReady);

    readProgress(0);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', onWindowScroll);
      window.removeEventListener('yazhven:lenis-ready', onLenisReady);
      lenisUnsub?.();
    };
  }, []);

  return state;
}

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'p' | 'span' | 'header' | 'footer';
  y?: number;
  x?: number;
  scale?: number;
  delay?: number;
  duration?: number;
  start?: string;
  once?: boolean;
  /** Subtle muted-to-bright scrubbed opacity (0.5 -> 1) on scroll */
  scrubOpacity?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  as = 'div',
  y = 24,
  x = 0,
  scale = 1,
  delay = 0,
  duration = 0.75,
  start = 'top 80%',
  once = true,
  scrubOpacity = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useGSAP(
    () => {
      if (reduced || isTestEnvironment() || !containerRef.current) return;
      ensureScrollTriggerRegistered();

      const el = containerRef.current;

      if (scrubOpacity) {
        gsap.fromTo(
          el,
          { opacity: 0.5, y: y ? Math.min(y, 16) : 0 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 45%',
              scrub: 0.5,
            },
          },
        );
        return;
      }

      gsap.from(el, {
        y,
        x,
        scale,
        opacity: 0,
        duration,
        delay,
        ease: 'power3.out',
        clearProps: 'will-change',
        scrollTrigger: {
          trigger: el,
          start,
          once,
        },
      });
    },
    { scope: containerRef, dependencies: [reduced, y, x, scale, delay, duration, start, once, scrubOpacity] },
  );

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={containerRef}
      className={`${reduced ? '' : 'will-change-[transform,opacity]'} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
};

export interface SplitTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div';
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  start?: string;
  once?: boolean;
}

function splitNodesIntoWords(
  node: React.ReactNode,
  inheritedClassName = '',
  keyPrefix = 'st',
): React.ReactNode {
  if (typeof node === 'string') {
    const tokens = node.split(/(\s+)/);
    return tokens.map((token, index) => {
      if (!token) return null;
      if (/^\s+$/.test(token)) {
        return <React.Fragment key={`${keyPrefix}-sp-${index}`}>{token}</React.Fragment>;
      }
      return (
        <span
          key={`${keyPrefix}-w-${index}`}
          data-split-word=""
          className={`inline-block align-baseline will-change-[transform,opacity,filter] ${inheritedClassName}`.trim()}
        >
          {token}
        </span>
      );
    });
  }

  if (typeof node === 'number') {
    return (
      <span
        key={`${keyPrefix}-num`}
        data-split-word=""
        className={`inline-block align-baseline will-change-[transform,opacity,filter] ${inheritedClassName}`.trim()}
      >
        {String(node)}
      </span>
    );
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) =>
      splitNodesIntoWords(child, inheritedClassName, `${keyPrefix}-${idx}`),
    );
  }

  if (React.isValidElement<{ children?: React.ReactNode; className?: string }>(node)) {
    const elClass = node.props?.className ?? '';
    const hasBgClip = elClass.includes('bg-clip-text');
    if (hasBgClip) {
      // Preserve gradient clip classes directly per split word so inline-block spans clip properly.
      return splitNodesIntoWords(node.props.children, `${inheritedClassName} ${elClass}`.trim(), `${keyPrefix}-clip`);
    }
    return React.cloneElement(node, {
      ...node.props,
      key: node.key ?? `${keyPrefix}-el`,
      children: splitNodesIntoWords(node.props.children, inheritedClassName, `${keyPrefix}-inner`),
    });
  }

  return node;
}

/**
 * Splits heading words into clean spans and reveals them with:
 * y: 40 -> 0, opacity: 0 -> 1, blur(8px) -> 0, duration 0.9s, stagger 0.06s,
 * ease power3.out, trigger at "top 80%", once: true.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  children,
  as = 'h2',
  className = '',
  stagger = 0.06,
  duration = 0.9,
  delay = 0,
  start = 'top 80%',
  once = true,
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotionPref();

  useGSAP(
    () => {
      if (reduced || isTestEnvironment() || !containerRef.current) return;
      ensureScrollTriggerRegistered();

      const words = containerRef.current.querySelectorAll('[data-split-word]');
      if (!words.length) return;

      gsap.from(words, {
        y: 40,
        opacity: 0,
        filter: 'blur(8px)',
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        clearProps: 'filter,will-change',
        scrollTrigger: {
          trigger: containerRef.current,
          start,
          once,
        },
      });
    },
    { scope: containerRef, dependencies: [reduced, stagger, duration, delay, start, once] },
  );

  const Tag = as as React.ElementType;
  return (
    <Tag ref={containerRef} className={className}>
      {splitNodesIntoWords(children)}
    </Tag>
  );
};

export interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /** Multiplier or percentage shift; e.g. 0.2 -> gentle +/-20px drift, 0.4 -> +/-40px */
  speed?: number;
  yPercentFrom?: number;
  yPercentTo?: number;
}

export const Parallax: React.FC<ParallaxProps> = ({
  children,
  className = '',
  speed,
  yPercentFrom = -8,
  yPercentTo = 8,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useGSAP(
    () => {
      if (reduced || isTestEnvironment() || !ref.current) return;
      ensureScrollTriggerRegistered();

      if (typeof speed === 'number') {
        const shift = Math.round(speed * 100);
        gsap.fromTo(
          ref.current,
          { y: -shift },
          {
            y: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        );
        return;
      }

      gsap.fromTo(
        ref.current,
        { yPercent: yPercentFrom },
        {
          yPercent: yPercentTo,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      );
    },
    { scope: ref, dependencies: [reduced, speed, yPercentFrom, yPercentTo] },
  );

  return (
    <div ref={ref} className={`${reduced ? '' : 'will-change-transform'} ${className}`.trim()}>
      {children}
    </div>
  );
};

export interface ParsedMetric {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
  useGrouping: boolean;
}

export function parseCountUpValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9-]*)(-?\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const normalized = numStr.replace(/,/g, '');
  const numeric = Number.parseFloat(normalized);
  if (!Number.isFinite(numeric)) return null;
  const decimalPart = normalized.split('.')[1];
  return {
    prefix,
    value: numeric,
    decimals: decimalPart ? decimalPart.length : 0,
    suffix,
    useGrouping: numStr.includes(','),
  };
}

export function formatCountUpValue(current: number, parsed: ParsedMetric): string {
  const formattedNumber = parsed.useGrouping
    ? Math.round(current).toLocaleString('en-IN')
    : parsed.decimals > 0
      ? current.toFixed(parsed.decimals)
      : String(Math.round(current));
  return `${parsed.prefix}${formattedNumber}${parsed.suffix}`;
}

export interface CountUpProps {
  value: string;
  duration?: number;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  value,
  duration = 1.8,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionPref();
  const [displayValue, setDisplayValue] = useState<string>(value);
  const parsed = parseCountUpValue(value);

  useGSAP(
    () => {
      if (!parsed || reduced || isTestEnvironment() || !ref.current) {
        setDisplayValue(value);
        return;
      }

      ensureScrollTriggerRegistered();

      const counter = { current: 0 };
      setDisplayValue(formatCountUpValue(0, parsed));

      gsap.to(counter, {
        current: parsed.value,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 68%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(formatCountUpValue(counter.current, parsed));
        },
        onComplete: () => {
          setDisplayValue(value);
        },
      });
    },
    { scope: ref, dependencies: [value, duration, reduced] },
  );

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {displayValue}
    </span>
  );
};

export interface EyebrowDrawProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps section eyebrow labels with a subtle left-to-right accent rule draw
 * triggered once at 85% viewport entry.
 */
export const EyebrowDraw: React.FC<EyebrowDrawProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionPref();

  useGSAP(
    () => {
      if (reduced || isTestEnvironment() || !ref.current || !lineRef.current) return;
      ensureScrollTriggerRegistered();

      gsap.from(lineRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <span ref={ref} className={`inline-flex items-center gap-2 ${className}`.trim()}>
      <span
        ref={lineRef}
        aria-hidden="true"
        className="inline-block h-[1.5px] w-5 bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] shrink-0 will-change-transform"
      />
      <span>{children}</span>
    </span>
  );
};

export interface StaggerCardsProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

/**
 * Staggers child `[data-stagger-card]` items (y: 60 -> 0, opacity: 0 -> 1,
 * scale: 0.96 -> 1, stagger 0.12) cleanly once on scroll.
 */
export const StaggerCards: React.FC<StaggerCardsProps> = ({
  children,
  className = '',
  stagger = 0.12,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useGSAP(
    () => {
      if (reduced || isTestEnvironment() || !ref.current) return;
      ensureScrollTriggerRegistered();

      const cards = ref.current.querySelectorAll('[data-stagger-card]');
      if (!cards.length) return;

      gsap.from(cards, {
        y: 60,
        opacity: 0,
        scale: 0.96,
        duration: 0.8,
        stagger,
        ease: 'power3.out',
        clearProps: 'will-change',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [reduced, stagger] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export { ScrollTrigger };
