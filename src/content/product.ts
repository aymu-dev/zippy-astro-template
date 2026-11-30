// Product: all copy of the page, one object per section, in page order.
// Brand, menus and footer links live in src/data/site.ts; photos in src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import { alt as photoAlt, face } from '../data/photos';
import type HeroSplit from '../sections/hero-split/HeroSplit.astro';
import type FeatureTrio from '../sections/feature-trio/FeatureTrio.astro';
import type MockupSplit from '../sections/mockup-split/MockupSplit.astro';
import type QuoteSingle from '../sections/quote-single/QuoteSingle.astro';

export const seo = { title: 'Product', description: 'Real-time analytics, team tools and fast, scalable pages: a tour of what Zippy does for your business.' };


export const hero = {
  headingLevel: 'h1',
  title: ['See real-time', 'analytics'],
  text: 'Zippy hands you the blocks & parts to build a polished, professional site, a landing page or a SaaS admin panel in no time at all.',
  cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
  brand: 'Zippy',
  avatar: face('suit', 20),
} satisfies ComponentProps<typeof HeroSplit>; // @fill hero-split

export const features = {
  layout: 'tile',
  srTitle: 'Get going in three steps',
  items: [
    { icon: 'download', title: 'Install the app', text: 'Set up your account in a minute with our app, right from any device you own.' },
    { icon: 'apps', title: 'Build a workspace', text: 'Shape it with any block you like, and add events from a list with one click.' },
    { icon: 'bolt', title: 'Watch performance', text: 'See how your work is going from anywhere, live numbers one click away.' },
  ],
} satisfies ComponentProps<typeof FeatureTrio>; // @fill feature-trio

export const team = {
  mockup: 'jobs',
  tone: 'band',
  title: ['Lead your remote', 'team with ease'],
  text: 'Zippy hands you the blocks and parts you need to build a polished, professional website, landing page or even a SaaS site of your own with Zippy.',
  items: [
    {
      title: 'Simplest way to build',
      text: 'Skip hiring headaches and onboard in 150 countries. Find the right person for each role.',
    },
    {
      title: 'Follow every team member',
      text: 'Cut hiring friction and onboard in 150 countries. Meet your best-fit candidate fast.',
    },
  ],
  avatars: [face('plaid', 60), face('curly', 60), face('glasses', 60)],
} satisfies ComponentProps<typeof MockupSplit>; // @fill mockup-split

export const speed = {
  mockup: 'candidates',
  tone: 'white',
  title: ['Tuned for pages', 'that load instantly'],
  text: 'Zippy hands you the blocks and parts you need to build a polished, professional website, landing page or a SaaS site of your own with Zippy.',
  items: [],
  avatars: [face('plaid', 60), face('beardBlue', 60), face('glasses', 60)],
} satisfies ComponentProps<typeof MockupSplit>; // @fill mockup-split

export const scale = {
  mockup: 'trial',
  tone: 'white',
  title: ['A foundation that', 'grows without limits'],
  text: 'Zippy hands you the blocks and parts you need to launch a polished, professional website or landing page fast.',
  items: [],
  avatars: [face('bald', 64)],
} satisfies ComponentProps<typeof MockupSplit>; // @fill mockup-split

export const quote = {
  quote:
    'At first I had my doubts, since every money app I tried before froze the moment I linked my bank and sent a message. Zippy loaded in seconds, never once got stuck, and it has run smoothly every day since.',
  name: 'Adrian Cole',
  role: ['Lead of Web Marketing', '@ Fernway Journal'],
  avatar: { src: face('greyBackdrop', 100), alt: photoAlt('greyBackdrop') },
} satisfies ComponentProps<typeof QuoteSingle>; // @fill quote-single
