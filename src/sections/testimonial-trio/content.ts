/**
 * Sample content for the testimonial trio (the Home 01 copy). Pages pass their
 * own props, including the avatar photos; these defaults only make
 * <TestimonialTrio /> render on its own (with neutral avatar slots).
 */
import type { Testimonial } from './TestimonialTrio.astro';

export const defaultTitle = ['Trusted for everyday money'];

export const defaultItems: Testimonial[] = [
  {
    quote:
      'I really enjoy apps that make my days lighter! Everything I need sits in one place, and that keeps our whole team better organized and focused on users.',
    name: 'Daniel Brooks',
    role: 'Project Manager at Corelane',
  },
  {
    quote:
      'What I like most is having it all in one spot: I can send emails and texts, run a live chat, and show pop-ups and push alerts across my website and on each page.',
    name: 'Marcus Hale',
    role: 'Founder at Mindloop',
  },
  {
    quote:
      'Simple to learn and quick to set up. I can give live help to the people on my site the moment they ask. It also connects with lots of tools.',
    name: 'Owen Carter',
    role: 'UX Lead at Brightfold',
  },
];
