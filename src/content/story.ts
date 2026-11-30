// Story pages (/case-study/<slug>): the shared copy, and one entry per story built from
// src/content/stories.ts. Every story shares the same body and figures; the logo, title and
// author come from its entry. Photos live in src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import type PostHero from '../sections/post-hero/PostHero.astro';
import type PostBody from '../sections/post-body/PostBody.astro';
import type StoryGrid from '../sections/story-grid/StoryGrid.astro';
import type CtaBand from '../sections/cta-band/CtaBand.astro';
import { alt, face, url } from '../data/photos';
import { stories, storyCard } from './stories';
import { cta as sharedCta } from './case-study';


export const paths = () => stories.map((entry) => ({ params: { slug: entry.slug } }));

/** Result figures shown on every story. */
const figures = [
  { value: '400%', label: 'Boost in calling productivity' },
  { value: '5x', label: 'More connects per agent' },
  { value: '7', label: 'hours saved per agent, each week' },
];

/** Article shared by every story; the photo goes where `{ type: 'photo' }` stands. */
const blocks: ComponentProps<typeof PostBody>['blocks'] = [
  { type: 'heading', text: 'Challenge' },
  {
    type: 'paragraph',
    text: 'When you run paid campaigns for an online shop, 40-60% of all orders may no longer show up in your ad platform reports. So for every 10 sales your campaigns bring in, only about 5 can be traced back to the ad that started them. The remaining 5 sales never appear anywhere in your ads dashboard.',
  },
  { type: 'paragraph', text: 'Reps lost hours every week chasing leads by hand, and managers could not see which calls moved deals.' },
  {
    type: 'list',
    items: ['Calls were logged by hand in several shared sheets.', 'Follow-ups slipped when a rep was out of the office or busy.', 'Managers saw results only at the end of the month.'],
  },
  {
    type: 'paragraph',
    text: 'The team needed one place to plan, place and review every call. It also wanted live numbers it could act on the same day.\n\nZippy gave them a shared call queue, automatic logging and live dashboards for every rep.',
  },
  { type: 'photo' },
  {
    type: 'paragraph',
    text: 'Within weeks the team moved its whole calling routine into Zippy. Reps now start each day with a ready queue and every call is logged on its own. Managers coach from live numbers instead of month-end reports and can spot a stalled deal early.',
  },
  { type: 'heading', text: 'Problem' },
  {
    type: 'paragraph',
    text: 'Leads arrived from many channels, but nobody owned the first call. Up to half of all new sign-ups waited more than a day for a reply, and some were never called at all. Each rep kept a private list, so the same lead was often called twice while others were missed for good.',
  },
  { type: 'paragraph', text: 'Without shared numbers, nobody knew which scripts or hours actually turned calls into sales.' },
  {
    type: 'list',
    items: ['New leads waited a full day for their first call.', 'Reps called the same contact twice by mistake.', 'Nobody could compare scripts, hours or channels.'],
  },
  {
    type: 'paragraph',
    text: 'The team needed a clear owner for every lead and a view of the whole funnel. It also wanted each call scored the moment it ended.\n\nWith Zippy, every lead lands in one queue, gets an owner at once and is called back within the hour.',
  },
];

export function story(slug: string | undefined) {
  const index = Math.max(
    0,
    stories.findIndex((entry) => entry.slug === slug),
  );
  const entry = stories[index];
  const others = stories.filter((_, i) => i !== index).slice(0, 3);
  return {
    seo: { title: entry.title.replace(/\.$/, ''), description: `How ${entry.company} works with Zippy: the challenge, the problem and the results.`, type: 'article' as const },
    hero: {
      company: { name: entry.company, glyph: entry.glyph },
      title: entry.title.replace(/\.$/, ''),
      author: { name: entry.author.name, role: entry.author.role, photo: { src: face(entry.author.photo, 57), alt: alt(entry.author.photo) } },
      figures,
    } satisfies ComponentProps<typeof PostHero>,
    body: {
      facts: {
        about: {
          text: `${entry.company} is a growing sales team that sells smart home kits online and runs every call from one shared workspace.`,
          link: { label: `www.${entry.company.toLowerCase()}.example`, href: 'https://example.com' },
        },
        industry: 'Technology',
        features: [
          { label: 'Call Monitor', href: '/product' },
          { label: 'Auto Dialer', href: '/product' },
          { label: 'Goal Tracking', href: '/product' },
        ],
      },
      blocks,
      photo: { src: url('teamTable', 873, 513), alt: alt('teamTable') },
    } satisfies ComponentProps<typeof PostBody>,
    more: {
      title: ['Read more customer', 'wins from our users'],
      stories: others.map(storyCard),
      tone: 'plain',
      spacing: 'compact',
    } satisfies ComponentProps<typeof StoryGrid>,
  };
}

export const cta = {
  ...sharedCta,
  cta: { label: 'Begin Right Now', href: '/pricing' },
  space: 'roomy',
} satisfies ComponentProps<typeof CtaBand>; // @fill cta-band
