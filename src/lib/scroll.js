import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pluginsRegistered = false;
let activeLenis = null;
let tickerCallback = null;
let mediaQuery = null;

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function ensureScrollTriggerRegistered() {
  if (!pluginsRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    pluginsRegistered = true;
  }
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function isTestEnvironment() {
  return (
    typeof import.meta !== 'undefined' &&
    Boolean(import.meta.env) &&
    import.meta.env.MODE === 'test'
  );
}

export function getLenisInstance() {
  return activeLenis;
}

/**
 * Smoothly scrolls to a selector, DOM element, or numeric Y position via Lenis
 * with a default 80px header offset, falling back to native scroll when reduced
 * motion is active or Lenis is unavailable.
 */
export function scrollToTarget(target, options = {}) {
  if (typeof window === 'undefined') return;

  const offset = typeof options.offset === 'number' ? options.offset : -80;

  if (prefersReducedMotion()) {
    if (typeof target === 'number') {
      window.scrollTo(0, Math.max(0, target + offset));
      return;
    }
    const el =
      typeof target === 'string'
        ? document.querySelector(target)
        : target;
    if (el instanceof HTMLElement) {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo(0, Math.max(0, top));
    }
    return;
  }

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      duration: typeof options.duration === 'number' ? options.duration : 1.05,
      immediate: Boolean(options.immediate),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: Math.max(0, target + offset), behavior: 'smooth' });
    return;
  }

  const el =
    typeof target === 'string'
      ? document.querySelector(target)
      : target;
  if (el instanceof HTMLElement) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

export function refreshScrollTriggers() {
  if (typeof window === 'undefined' || isTestEnvironment()) return;
  ensureScrollTriggerRegistered();
  ScrollTrigger.refresh();
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Returns a cleanup function that tears down Lenis, ticker bindings, and all
 * active ScrollTriggers.
 */
export function initLenisAndGsap() {
  if (typeof window === 'undefined' || isTestEnvironment()) {
    return () => {};
  }

  ensureScrollTriggerRegistered();

  if (prefersReducedMotion()) {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    return () => {};
  }

  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  activeLenis = lenis;
  window.dispatchEvent(new CustomEvent('yazhven:lenis-ready'));

  const onLenisScroll = () => {
    ScrollTrigger.update();
  };
  lenis.on('scroll', onLenisScroll);

  tickerCallback = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  const handleLoadRefresh = () => {
    ScrollTrigger.refresh();
  };

  window.addEventListener('load', handleLoadRefresh, { once: true });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    }).catch(() => {
      // Ignore font readiness errors in non-supporting environments.
    });
  }

  if (typeof window.matchMedia === 'function') {
    mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const handleReducedMotionChange = (event) => {
      if (event.matches && activeLenis) {
        activeLenis.destroy();
        activeLenis = null;
        if (tickerCallback) {
          gsap.ticker.remove(tickerCallback);
          tickerCallback = null;
        }
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }
    };
    mediaQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      window.removeEventListener('load', handleLoadRefresh);
      mediaQuery?.removeEventListener('change', handleReducedMotionChange);
      lenis.off('scroll', onLenisScroll);
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }

  return () => {
    window.removeEventListener('load', handleLoadRefresh);
    lenis.off('scroll', onLenisScroll);
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}
