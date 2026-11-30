/**
 * Literal Tailwind class strings for the two-plan pricing section (never build
 * class names dynamically; Tailwind only finds whole strings).
 */

/** Section heading: 42px on phones, 62px from 810px, 72px from 1200px, with the dark-to-slate text fill. */
export const headingClass =
  'm-0 font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif) text-[2.625rem] leading-[1.2] font-bold tracking-[-0.109375rem] [background-image:linear-gradient(282deg,var(--color-heading-to,#6a6d85)_0%,var(--color-heading-from,#0c0f23)_100%)] bg-clip-text text-transparent min-[810px]:text-[3.875rem] min-[810px]:tracking-[-0.16rem] min-[1200px]:text-[4.5rem] min-[1200px]:tracking-[-0.1875rem]';

/** Purple plan button: lifts 2px on hover, the arrow nudges right; both off with reduced motion. */
export const ctaClass =
  'group/cta mt-[1.5625rem] flex min-h-16 items-center justify-center gap-[0.6875rem] rounded-(--radius-button,12px) bg-(--color-accent,#4c3cff) px-6 text-[1rem] leading-[1.6] font-semibold tracking-[-0.01875rem] text-(--color-accent-ink,#ffffff) no-underline [transition:background-color_0.2s,transform_0.2s] hover:bg-[color-mix(in_srgb,var(--color-accent,#4c3cff)_88%,#000000)] hover:[transform:translateY(-2px)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#4c3cff) motion-reduce:hover:[transform:none]';

/** The arrow inside the button. */
export const ctaArrowClass =
  'flex-none [transition:transform_0.2s] group-hover/cta:[transform:translateX(3px)] motion-reduce:group-hover/cta:[transform:none]';
