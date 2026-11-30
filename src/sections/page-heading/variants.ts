/**
 * Literal Tailwind class maps for the page heading (never build class names
 * dynamically; Tailwind only finds whole strings).
 */

/** Alignment of the title, the note line and the text. */
export const aligns = {
  left: 'text-left',
  center: 'text-center',
} as const;

/** Width cap of the text paragraph, per alignment. */
export const textWidths = {
  left: 'max-w-[46.5rem]',
  center: 'mx-auto max-w-[41.75rem]',
} as const;

/**
 * Top padding (it includes the absolute header's height). Phones 100px, tablets
 * 140px, desktops per layout: 161px left, 172px centred, 168px with a note line.
 */
export const tops = {
  left: 'pt-[6.25rem] min-[810px]:pt-[8.75rem] min-[1200px]:pt-[10.0625rem]',
  center: 'pt-[6.25rem] min-[810px]:pt-[8.75rem] min-[1200px]:pt-[10.75rem]',
  note: 'pt-[6.25rem] min-[810px]:pt-[8.75rem] min-[1200px]:pt-[10.5rem]',
} as const;

/** Bottom padding from 810px (phones always 60px): sm 71px, md 91px, lg 114px, xl 148px. */
export const bottoms = {
  sm: 'pb-[3.75rem] min-[810px]:pb-[4.4375rem]',
  md: 'pb-[3.75rem] min-[810px]:pb-[5.6875rem]',
  lg: 'pb-[3.75rem] min-[810px]:pb-[7.125rem]',
  xl: 'pb-[3.75rem] min-[810px]:pb-[9.25rem]',
} as const;

export type Align = keyof typeof aligns;
export type Space = keyof typeof bottoms;
