/**
 * Glyphs for the invented company logos on the story cards. Each is a set of
 * SVG path strings drawn in a 32 × 24 box: the first path takes the accent
 * colour, the others the deep ink-blue of the wordmark. A logo = glyph +
 * the company name as a bold wordmark (see CompanyLogo.astro).
 */
export const glyphs = {
  /** Two slanted bars. */
  slant: ['M7 3h12l-6 8H1z', 'M19 13h12l-6 8H13z'],
  /** A ring with a dot. */
  orbit: ['M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', 'M26 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'],
  /** Stacked chevrons. */
  peak: ['M2 14 11 5l9 9h-6l-3-3-3 3z', 'M12 20l9-9 9 9h-6l-3-3-3 3z'],
  /** A leaf of two quarter circles. */
  leaf: ['M2 22C2 10 8 2 20 2c0 12-6 20-18 20z', 'M22 22c0-6 3-10 9-10 0 6-3 10-9 10z'],
  /** A square and a circle. */
  block: ['M2 4h12v16H2z', 'M24 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z'],
} as const;

export type Glyph = keyof typeof glyphs;
