/**
 * Literal Tailwind class maps for the story grid (never build class names
 * dynamically; Tailwind only finds whole strings).
 */

/**
 * band: grey band with white cards (the stories page).
 * plain: white page with grey cards (under a story).
 */
export const tones = {
  band: { section: 'bg-(--color-surface,#f5f7f9)', card: 'bg-(--color-bg,#ffffff)' },
  plain: { section: 'bg-(--color-bg,#ffffff)', card: 'bg-(--color-surface,#f5f7f9)' },
} as const;

/** Section padding: roomy (105px top, 143px bottom from 1200px) or compact (89px top, 90px bottom). */
export const spacings = {
  roomy: 'py-[3.75rem] min-[810px]:py-[5rem] min-[1200px]:pt-[6.5625rem] min-[1200px]:pb-[8.9375rem]',
  compact: 'py-[3.75rem] min-[810px]:py-[5rem] min-[1200px]:pt-[5.5625rem] min-[1200px]:pb-[5.625rem]',
} as const;

/** Gap between the title and the cards. */
export const titleGaps = {
  roomy: 'mt-10 min-[1200px]:mt-[6.375rem]',
  compact: 'mt-10 min-[1200px]:mt-[3.9375rem]',
} as const;

export type Tone = keyof typeof tones;
export type Spacing = keyof typeof spacings;
