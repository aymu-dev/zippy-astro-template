// Customer stories: one entry per story page (/case-study/<slug>) and per card in the story grids.
// Every company and person is invented; photos live in src/data/photos.ts.
import { alt, face, type PhotoKey } from '../data/photos';

export type Glyph = 'slant' | 'orbit' | 'peak' | 'leaf' | 'block';

export interface StoryEntry {
  slug: string;
  company: string;
  glyph: Glyph;
  title: string;
  author: { name: string; role: string; photo: PhotoKey };
}

export const stories: StoryEntry[] = [
  {
    slug: 'velora-hits-its-revenue-goals-faster',
    company: 'Velora',
    glyph: 'slant',
    title: 'Velora reaches its revenue goals far faster with Zippy.',
    author: { name: 'Lucas Hale', role: 'SEO Lead', photo: 'curly' },
  },
  {
    slug: 'corvenzo-tripled-its-calls-in-two-months',
    company: 'Corvenzo',
    glyph: 'orbit',
    title: 'Corvenzo tripled its calls in just two months.',
    author: { name: 'Martin Cole', role: 'CEO - Corvenzo', photo: 'beardBlue' },
  },
  {
    slug: 'brivane-wins-more-deals',
    company: 'Brivane',
    glyph: 'peak',
    title: 'Brivane wins 32% more deals with Zippy.',
    author: { name: 'Victor Hayes', role: 'President at Brivane', photo: 'bald' },
  },
  {
    slug: 'nuvelta-sees-300-percent-roi',
    company: 'Nuvelta',
    glyph: 'leaf',
    title: 'Nuvelta sees more than 300% ROI on Zippy.',
    author: { name: 'Samuel Price', role: 'Founder of Nuvelta', photo: 'navy' },
  },
  {
    slug: 'lumvera-reaches-its-sales-targets-sooner',
    company: 'Lumvera',
    glyph: 'block',
    title: 'Lumvera reaches its sales targets sooner with Zippy.',
    author: { name: 'Felix Romero', role: 'Designer at Lumvera', photo: 'tee' },
  },
  {
    slug: 'nathan-closes-more-deals',
    company: 'Haldrix',
    glyph: 'orbit',
    title: 'Nathan closes 21% more of his deals with Zippy.',
    author: { name: 'Nathan Brooks', role: 'Product Manager', photo: 'plaid' },
  },
  {
    slug: 'quillora-beats-its-growth-targets',
    company: 'Quillora',
    glyph: 'peak',
    title: 'Quillora beats its yearly growth targets with Zippy.',
    author: { name: 'Isaac Turner', role: 'Development Manager at Quillora Labs', photo: 'beardGlasses' },
  },
  {
    slug: 'tessivo-hits-its-revenue-goals-early',
    company: 'Tessivo',
    glyph: 'slant',
    title: 'Tessivo hits its revenue goals early thanks to Zippy.',
    author: { name: 'Adrian Walsh', role: 'Development Manager at Tessivo Labs', photo: 'crewNeck' },
  },
  {
    slug: 'orbelin-grows-its-revenue-faster',
    company: 'Orbelin',
    glyph: 'leaf',
    title: 'Orbelin grows its yearly revenue faster with Zippy.',
    author: { name: 'Caleb Ward', role: 'Development Manager at Orbelin Group', photo: 'lightJacket' },
  },
];

export const storyHref = (slug: string) => `/case-study/${slug}`;

/** A story as a card for the story grids. */
export const storyCard = (entry: StoryEntry) => ({
  href: storyHref(entry.slug),
  company: entry.company,
  glyph: entry.glyph,
  title: entry.title,
  name: entry.author.name,
  role: entry.author.role,
  avatar: { src: face(entry.author.photo, 50), alt: alt(entry.author.photo) },
});
