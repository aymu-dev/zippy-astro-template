/**
 * Sample content for the story grid (the stories page). Pages pass their own
 * props; these defaults only make <StoryGrid /> render on its own. Avatars
 * have no default: without them each card shows a neutral round slot.
 */
import type { Glyph } from './logos';

export interface Story {
  /** Link to the story page. */
  href: string;
  /** Company name, drawn as the logo wordmark. */
  company: string;
  /** Glyph of the drawn logo. */
  glyph?: Glyph;
  /** Logo image URL; replaces the drawn logo. */
  logo?: string;
  title: string;
  name: string;
  role: string;
  /** Round avatar; omit for a neutral slot. */
  avatar?: { src: string; alt: string };
}

export const defaultTitle = ['More customer stories', 'from businesses like yours'];

export const defaultStories: Story[] = [
  { href: '/case-study/velora-hits-its-revenue-goals-faster', company: 'Velora', glyph: 'slant', title: 'Velora reaches its revenue goals far faster with Zippy.', name: 'Lucas Hale', role: 'SEO Lead' },
  { href: '/case-study/corvenzo-tripled-its-calls-in-two-months', company: 'Corvenzo', glyph: 'orbit', title: 'Corvenzo tripled its calls in just two months.', name: 'Martin Cole', role: 'CEO - Corvenzo' },
  { href: '/case-study/brivane-wins-more-deals', company: 'Brivane', glyph: 'peak', title: 'Brivane wins 32% more deals with Zippy.', name: 'Victor Hayes', role: 'President at Brivane' },
  { href: '/case-study/nuvelta-sees-300-percent-roi', company: 'Nuvelta', glyph: 'leaf', title: 'Nuvelta sees more than 300% ROI on Zippy.', name: 'Samuel Price', role: 'Founder of Nuvelta' },
  { href: '/case-study/lumvera-reaches-its-sales-targets-sooner', company: 'Lumvera', glyph: 'block', title: 'Lumvera reaches its sales targets sooner with Zippy.', name: 'Felix Romero', role: 'Designer at Lumvera' },
  { href: '/case-study/nathan-closes-more-deals', company: 'Haldrix', glyph: 'orbit', title: 'Nathan closes 21% more of his deals with Zippy.', name: 'Nathan Brooks', role: 'Product Manager' },
  { href: '/case-study/quillora-beats-its-growth-targets', company: 'Quillora', glyph: 'peak', title: 'Quillora beats its yearly growth targets with Zippy.', name: 'Isaac Turner', role: 'Development Manager at Quillora Labs' },
  { href: '/case-study/tessivo-hits-its-revenue-goals-early', company: 'Tessivo', glyph: 'slant', title: 'Tessivo hits its revenue goals early thanks to Zippy.', name: 'Adrian Walsh', role: 'Development Manager at Tessivo Labs' },
  { href: '/case-study/orbelin-grows-its-revenue-faster', company: 'Orbelin', glyph: 'leaf', title: 'Orbelin grows its yearly revenue faster with Zippy.', name: 'Caleb Ward', role: 'Development Manager at Orbelin Group' },
];
