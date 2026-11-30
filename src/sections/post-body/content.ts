/**
 * Sample content for the story body (the story pages). Pages pass their own
 * props; these defaults only make <PostBody /> render on its own. The photo
 * has no default: without it a neutral photo slot shows.
 */

/** One block of the article, rendered in order. */
export type Block =
  | { type: 'heading'; text: string }
  /** A paragraph; a blank line ("\n\n") inside the text adds a second paragraph one line below. */
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  /** The article photo (from the `photo` prop) goes here. */
  | { type: 'photo' };

export interface Facts {
  /** Short company description and an optional website link. */
  about?: { text: string; link?: { label: string; href: string } };
  industry?: string;
  /** Product features the company used; with `href` each one is a link. */
  features?: { label: string; href?: string }[];
}

export const defaultLabels = { about: 'About', industry: 'Industry', features: 'Features used' };

export const defaultFacts: Facts = {
  about: {
    text: 'A growing sales team that sells smart home kits online and runs its outbound calls from one shared workspace.',
    link: { label: 'www.velora.example', href: 'https://example.com' },
  },
  industry: 'Technology',
  features: [
    { label: 'Call Monitor', href: '/product' },
    { label: 'Auto Dialer', href: '/product' },
    { label: 'Goal Tracking', href: '/product' },
  ],
};

const section = (title: string): Block[] => [
  { type: 'heading', text: title },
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
];

export const defaultBlocks: Block[] = [
  ...section('Challenge'),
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
