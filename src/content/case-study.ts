// Stories: all copy of the page, one object per section, in page order.
// Brand, menus and footer links live in src/data/site.ts; photos in src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import type PageHeading from '../sections/page-heading/PageHeading.astro';
import type StatRow from '../sections/stat-row/StatRow.astro';
import type StoryGrid from '../sections/story-grid/StoryGrid.astro';
import type CtaBand from '../sections/cta-band/CtaBand.astro';
import { stories as storyEntries, storyCard } from './stories';

export const seo = { title: 'Stories', description: 'Customer stories: how growing teams use Zippy to save time, close more deals and hit their revenue goals.' };


export const heading = {
  align: 'center',
  title: ['Success Stories'],
  text: 'Zippy hands you the blocks and parts you need to launch a polished site, product page or admin dashboard for any SaaS.',
  space: 'xl',
} satisfies ComponentProps<typeof PageHeading>; // @fill page-heading

export const stats = {
  stats: [
    { value: '15', label: 'Years in\nthe market' },
    { value: '86k', label: 'Happy customers everywhere' },
    { value: '30k', label: 'Projects delivered to date' },
    { value: '4.8', label: 'Average client rating' },
  ],
} satisfies ComponentProps<typeof StatRow>; // @fill stat-row

export const stories = {
  title: ['More customer stories', 'from businesses like yours'],
  stories: storyEntries.map(storyCard),
} satisfies ComponentProps<typeof StoryGrid>; // @fill story-grid

export const cta = {
  title: ['Ready to jump right in?'],
  text: 'Pick the blocks you like, shape them into a page that fits your brand, and launch it with every section neatly sorted into the right place.',
  cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
  note: 'No card details needed',
} satisfies ComponentProps<typeof CtaBand>; // @fill cta-band
