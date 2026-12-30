'use client';
import { useEffect, useState } from 'react';

/**
 * Smoothly animates a numeric value from 0 to target over durationMs when enabled.
 * Initializes deterministically to 0 for SSR hydration safety, then respects
 * prefers-reduced-motion inside useEffect.
 */
export function useCountUp(target, isActive, durationMs = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isActive) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || durationMs <= 0) {
      setValue(target);
      return undefined;
    }

    let rafId = null;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [target, isActive, durationMs]);

  return value;
}
