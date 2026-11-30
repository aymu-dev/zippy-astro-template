/**
 * Literal Tailwind class strings of the split hero (never build class names
 * dynamically). Breakpoints: below 810px phone (mockup on top, zoomed),
 * 810px tablet (stacked, mockup at full size), 1200px two columns.
 */

/** Title: the dark-to-slate gradient clipped to the text. */
export const heading =
  'm-0 inline-block bg-[linear-gradient(282deg,var(--color-heading-to,#6a6d85)_0%,var(--color-heading-from,#0c0f23)_100%)] bg-clip-text pb-[0.06em] font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif) text-[2.625rem] leading-[1.2] font-bold tracking-[-0.109375rem] text-transparent min-[810px]:text-[3.75rem] min-[810px]:tracking-[-0.1875rem] min-[1200px]:text-[5rem] min-[1200px]:leading-[1.06] min-[1200px]:tracking-[-0.25rem]';

export const paragraph =
  'mx-auto mt-[0.875rem] mb-0 max-w-[29.9375rem] text-[1.125rem] leading-[1.7] tracking-[-0.01875rem] text-(--color-ink-muted,#3b4147) min-[1200px]:mx-0 min-[1200px]:mt-[1.5625rem]';

/** Purple button; lifts 2px on hover and its arrow nudges right. */
export const button =
  'group inline-flex h-14 items-center gap-2.5 rounded-(--radius-button,12px) bg-(--color-accent,#4c3cff) px-[1.125rem] text-[1rem] leading-[1.6] font-semibold tracking-[-0.01875rem] text-(--color-accent-ink,#ffffff) no-underline transition-[translate,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[color-mix(in_srgb,var(--color-accent,#4c3cff)_88%,#000000)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#4c3cff) motion-reduce:transition-none motion-reduce:hover:translate-y-0 min-[810px]:h-16 min-[810px]:px-6';

export const buttonArrow =
  'transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0';
