import { useRef } from 'react';
import { useDemoForm } from './use-demo-form';

/**
 * The contact form's demo behaviour (see use-demo-form.ts): validates and
 * shows an inline success line, never sends. It renders only a hidden
 * marker; the form stays server-rendered Astro markup.
 */
export default function DemoForm() {
  const ref = useRef<HTMLSpanElement>(null);
  useDemoForm(ref);
  return <span ref={ref} hidden data-form-anchor="" />;
}
