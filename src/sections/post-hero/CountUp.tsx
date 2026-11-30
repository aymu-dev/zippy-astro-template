import { useRef } from 'react';
import { useCountUp } from './use-count-up';

/**
 * Counts the section's figures up from 0 when they scroll into view (see
 * use-count-up.ts). It renders only a hidden marker; the figures stay
 * server-rendered with their final values.
 */
export default function CountUp() {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref);
  return <span ref={ref} hidden data-count-anchor="" />;
}
