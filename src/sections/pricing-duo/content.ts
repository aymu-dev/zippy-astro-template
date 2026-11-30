/**
 * Sample content for the two-plan pricing section (the Home 01 copy). Pages
 * pass their own props; these defaults only make <PricingDuo /> render on its own.
 */
import type { Plan } from './PricingDuo.astro';

const features = ['130+ Ready Blocks', 'Great for Founders, Freelancers', 'Styled with utility CSS', 'Priority Support', 'Ongoing Updates'];

export const defaultTitle = ['Simple, fair', 'pricing plans'];

export const defaultText =
  'Pick the plan that suits how you manage money today and switch it any time. Every plan comes with the core tools to keep spending in check.';

export const defaultPlans: Plan[] = [
  {
    name: 'Growth',
    price: '$199',
    description: 'Great for growing teams and young startups that want one clear home for their money.',
    cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
    featuresTitle: 'Included in plan:',
    features,
  },
  {
    name: 'Corporate',
    price: '$399',
    description: 'Made for larger companies and owners who need full control of every team account.',
    cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
    featuresTitle: 'Included in plan:',
    features,
  },
];
