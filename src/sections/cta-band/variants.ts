/**
 * Literal Tailwind class maps for the CTA band (never build class names
 * dynamically; Tailwind only finds whole strings).
 *
 * Spacing presets. Phones are the same for both: 58px top, 60px bottom,
 * text 28px and button 40px below, paragraph capped at 297px.
 * tight (from 810px): 100px top, 120px bottom, text 20px / button 32px below, paragraph up to 810px.
 * roomy (from 810px): 132px top, 120px bottom, text 25px / button 37px below, paragraph up to 740px.
 */
export const spaces = {
  tight: {
    band: 'pt-[3.625rem] pb-[3.75rem] min-[810px]:pt-[6.25rem] min-[810px]:pb-[7.5rem]',
    text: 'mt-[1.75rem] max-w-[18.5625rem] min-[810px]:mt-[1.25rem] min-[810px]:max-w-[50.625rem]',
    button: 'mt-[2.5rem] min-[810px]:mt-[2rem]',
  },
  roomy: {
    band: 'pt-[3.625rem] pb-[3.75rem] min-[810px]:pt-[8.25rem] min-[810px]:pb-[7.5rem]',
    text: 'mt-[1.75rem] max-w-[18.5625rem] min-[810px]:mt-[1.5625rem] min-[810px]:max-w-[46.25rem]',
    button: 'mt-[2.5rem] min-[810px]:mt-[2.3125rem]',
  },
} as const;

export type Space = keyof typeof spaces;
