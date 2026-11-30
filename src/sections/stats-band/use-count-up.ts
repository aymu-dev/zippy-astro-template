import { useEffect, type RefObject } from 'react';

/** Count-up length in milliseconds. */
const DURATION = 1600;

/**
 * True when the page should skip animation and show the final figures: the
 * visitor asked to reduce motion, or an automated browser is loading the page.
 */
function prefersReducedMotion(): boolean {
  return navigator.webdriver || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Count-up for every `[data-count]` element in the section that contains `ref`.
 * The element's server text is the final figure ("36K+", "94%", "$1,200"):
 * the hook splits it into prefix, number and suffix, and when the element is
 * 20% inside the viewport it rewrites the text from 0 to the number over 1.6s
 * (ease-out cubic), keeping the prefix, suffix, decimals and thousands
 * separators. The counted text is `aria-hidden`; a visually hidden sibling
 * holds the final figure for screen readers. Nothing runs with reduced motion.
 */
export function useCountUp(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const frames = new Set<number>();
    const run = (el: HTMLElement) => {
      const final = el.dataset.count ?? el.textContent ?? '';
      const match = final.match(/^(\D*)([\d.,]+)(.*)$/);
      if (!match) return;
      const [, prefix, digits, suffix] = match;
      const target = Number(digits.replace(/,/g, ''));
      const decimals = (digits.split('.')[1] ?? '').length;
      const grouped = digits.includes(',');
      const format = (n: number) =>
        n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped });
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        const eased = 1 - (1 - t) ** 3;
        el.textContent = t < 1 ? `${prefix}${format(target * eased)}${suffix}` : final;
        if (t < 1) frames.add(requestAnimationFrame(step));
      };
      el.textContent = `${prefix}${format(0)}${suffix}`;
      frames.add(requestAnimationFrame(step));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          run(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      frames.forEach((f) => cancelAnimationFrame(f));
    };
  }, [ref]);
}
