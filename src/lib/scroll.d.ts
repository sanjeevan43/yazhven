import type Lenis from 'lenis';

export interface ScrollToOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}

export const REDUCED_MOTION_QUERY: string;

export function ensureScrollTriggerRegistered(): void;
export function prefersReducedMotion(): boolean;
export function isTestEnvironment(): boolean;
export function getLenisInstance(): Lenis | null;
export function scrollToTarget(
  target: string | HTMLElement | number,
  options?: ScrollToOptions,
): void;
export function refreshScrollTriggers(): void;
export function initLenisAndGsap(): () => void;
