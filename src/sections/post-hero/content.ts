/**
 * Sample content for the story hero (the first story page). Pages pass their
 * own props; these defaults only make <PostHero /> render on its own. The
 * author photo has no default: without it a neutral round slot shows.
 */
import type { Glyph } from './logos';

export interface Figure {
  /** The figure as shown, e.g. "400%"; it counts up from 0 on scroll. */
  value: string;
  label: string;
}

/** Company shown as the logo: a drawn glyph and wordmark, or `logo` (image URL) instead. */
export interface Company {
  name: string;
  glyph?: Glyph;
  logo?: string;
}

/** Story author; `photo` is a round portrait (omit for a neutral slot). */
export interface Author {
  name: string;
  role: string;
  photo?: { src: string; alt: string };
}

export const defaultCompany: Company = { name: 'Velora', glyph: 'slant' };

export const defaultTitle = 'Velora reaches its revenue goals far faster with Zippy';

export const defaultAuthor: Author = { name: 'Lucas Hale', role: 'SEO Lead' };

export const defaultFigures: Figure[] = [
  { value: '400%', label: 'Boost in calling productivity' },
  { value: '5x', label: 'More connects per agent' },
  { value: '7', label: 'hours saved per agent, each week' },
];
