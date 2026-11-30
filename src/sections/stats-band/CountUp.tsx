import { useRef } from 'react';
import { useCountUp } from './use-count-up';

/**
 * Counts the band's figures up from zero the first time they scroll into view
 * (see use-count-up.ts). It renders only a hidden marker; the figures stay
 * server-rendered Astro markup holding their final text.
 */
export default function CountUp() {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref);
  return <span ref={ref} hidden data-count-anchor="" />;
}
