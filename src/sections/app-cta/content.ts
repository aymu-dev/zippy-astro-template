/**
 * Sample content for the app call-to-action (the Home 01 copy). Pages pass
 * their own props, including the photo; these defaults only make <AppCta />
 * render on its own (with a neutral photo slot).
 */
import type { Store, Rating } from './AppCta.astro';

export const defaultTitle = ['A brighter future', 'for your finances'];

export const defaultText =
  'Manage spending, savings and bills from one simple app built for real life. Get set up in minutes and see your whole money picture right away.';

export const defaultStores: Store[] = [
  { kicker: 'Download on the', label: 'App Shelf', href: '#', icon: 'download' },
  { kicker: 'Get it on', label: 'Store Hub', href: '#', icon: 'bag' },
];

export const defaultRating: Rating = { title: 'Loved by 50k+ customers', score: '4.4/5', reviews: '3,841 Reviews', stars: 5 };
