/**
 * Literal Tailwind class strings of the mockup split (never build class names
 * dynamically). `layout` holds the geometry of each mockup: every mockup has
 * its own column widths, side, vertical padding and gaps, measured per usage.
 * Breakpoints: below 810px the phone layout (mockup on top, scaled with CSS
 * zoom), 810px the tablet layout (mockup at full size), 1200px two columns.
 */
import type { MockupKind } from './content';

export interface Layout {
  /** Vertical padding of the section. */
  pad: string;
  /** Grid columns and alignment from 1200px (mockup column first in the DOM). */
  grid: string;
  /** Mockup column side from 1200px: 'min-[1200px]:order-2' puts it on the right. */
  side: string;
  /** Phone zoom of the fixed-size mockup drawing. */
  media: string;
  /** Copy column: alignment and layout. */
  copy: string;
  /** Gap between the title and the paragraph. */
  textGap: string;
  /** Size and max width of the paragraph. */
  text: string;
  /** Gap above the check items or button. */
  moreGap: string;
}

const twoCols = 'min-[1200px]:justify-between';

export const layout: Record<MockupKind, Layout> = {
  bank: {
    side: '',
    pad: 'py-0',
    grid: `min-[1200px]:grid-cols-[491px_minmax(0,605px)] min-[1200px]:items-stretch ${twoCols}`,
    media: '[zoom:0.672] min-[810px]:[zoom:1]',
    copy: 'text-left min-[1200px]:flex min-[1200px]:flex-col min-[1200px]:justify-between min-[1200px]:py-[0.9375rem]',
    textGap: 'mt-6',
    text: 'max-w-[37.8125rem]',
    moreGap: 'mt-[2.375rem] min-[1200px]:mt-0',
  },
  jobs: {
    side: '',
    pad: 'py-[3.75rem] min-[1200px]:py-[8.75rem]',
    grid: `min-[1200px]:grid-cols-[554px_minmax(0,605px)] min-[1200px]:items-center ${twoCols}`,
    media: '[zoom:0.339] min-[810px]:[zoom:1]',
    copy: 'text-left',
    textGap: 'mt-[1.875rem] min-[1200px]:mt-8',
    text: 'max-w-[37.8125rem]',
    moreGap: 'mt-[2.375rem] min-[1200px]:mt-[7.0625rem]',
  },
  candidates: {
    side: 'min-[1200px]:order-2',
    pad: 'py-[3.75rem] min-[1200px]:py-[8.125rem]',
    grid: `min-[1200px]:grid-cols-[minmax(0,680px)_541px] min-[1200px]:items-center ${twoCols}`,
    media: '[zoom:0.374] min-[810px]:[zoom:1]',
    copy: 'text-center min-[1200px]:text-left',
    textGap: 'mt-6',
    text: 'mx-auto max-w-[34.4375rem] min-[1200px]:mx-0',
    moreGap: 'mt-10',
  },
  trial: {
    side: '',
    pad: 'pt-0 pb-[3.75rem] min-[1200px]:pb-[8.75rem]',
    grid: `min-[1200px]:grid-cols-[441px_minmax(0,655px)] min-[1200px]:items-center ${twoCols}`,
    media: '[zoom:0.449] min-[810px]:[zoom:1]',
    copy: 'text-center min-[1200px]:text-left',
    textGap: 'mt-6',
    text: 'mx-auto max-w-[38.5rem] min-[1200px]:mx-0',
    moreGap: 'mt-10',
  },
};

/** Section background per tone: white, or the pale grey-blue band. */
export const toneBg = {
  white: 'bg-(--color-bg,#ffffff)',
  band: 'bg-(--color-hero,#f3f7fa)',
} as const;

/** Heading: the dark-to-slate gradient clipped to the text. */
export const heading =
  'm-0 inline-block bg-[linear-gradient(282deg,var(--color-heading-to,#6a6d85)_0%,var(--color-heading-from,#0c0f23)_100%)] bg-clip-text pb-[0.06em] font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif) text-[2.625rem] leading-[1.2] font-bold tracking-[-0.109375rem] text-transparent min-[810px]:text-[3.75rem] min-[1200px]:text-[4.5rem] min-[1200px]:tracking-[-0.1875rem]';

/** Paragraph base (size per mockup comes from `layout[...].text` when it differs). */
export const paragraph = 'mb-0 text-[1.125rem] leading-[1.7] tracking-[-0.01875rem] text-(--color-ink-muted,#3b4147)';

/** Purple button with an arrow that nudges right on hover; the button lifts 2px. */
export const button =
  'group inline-flex h-14 items-center gap-2.5 rounded-(--radius-button,12px) bg-(--color-accent,#4c3cff) px-[1.125rem] text-[1rem] leading-[1.6] font-semibold tracking-[-0.01875rem] text-(--color-accent-ink,#ffffff) no-underline transition-[translate,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[color-mix(in_srgb,var(--color-accent,#4c3cff)_88%,#000000)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#4c3cff) motion-reduce:transition-none motion-reduce:hover:translate-y-0 min-[810px]:h-16 min-[810px]:px-6';

export const buttonArrow = 'transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0';

/** Gentle idle float for floating mockup cards (keyframes in MockupSplit.astro's <style>). */
export const float = 'animate-[zippy-mockup-split-float_6s_ease-in-out_infinite] motion-reduce:animate-none';
