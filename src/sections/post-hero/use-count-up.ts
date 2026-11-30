import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from './use-section-motion';

/** Splits "86k" into 86 and "k", "4.8" into 4.8 (one decimal) and "", "1,200+" into 1200 and "+". */
function parse(text: string): { value: number; decimals: number; prefix: string; suffix: string } | null {
  const match = text.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const digits = match[2].replace(/,/g, '');
  return {
    prefix: match[1],
    value: Number(digits),
    decimals: digits.includes('.') ? digits.split('.')[1].length : 0,
    suffix: match[3],
  };
}

/**
 * Count-up for the figures of the section that contains `ref`: each
 * `[data-count]` element counts from 0 to the number it already shows (the
 * server HTML holds the final value) over 1.4s with an ease-out curve, the
 * first time it is 12% inside the viewport. Prefix, suffix and decimals are
 * kept ("86k", "4.8", "$1,200"). Screen readers read the final value from the
 * element's `aria-label`, set before counting starts. Does nothing when
 * motion is reduced.
 */
export function useCountUp(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root || prefersReducedMotion()) return;
    const frames = new Set<number>();
    const run = (element: HTMLElement) => {
      const final = element.textContent ?? '';
      const parts = parse(final.trim());
      if (!parts) return;
      element.setAttribute('aria-label', final.trim());
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = (parts.value * eased).toFixed(parts.decimals);
        element.textContent = `${parts.prefix}${current}${parts.suffix}`;
        if (t < 1) frames.add(requestAnimationFrame(tick));
        else element.textContent = final;
      };
      frames.add(requestAnimationFrame(tick));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          run(entry.target as HTMLElement);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    root.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      frames.forEach((frame) => cancelAnimationFrame(frame));
    };
  }, [ref]);
}
