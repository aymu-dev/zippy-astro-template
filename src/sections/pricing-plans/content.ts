/**
 * Sample content for the pricing plans. Pages pass their own props; these
 * defaults only make <PricingPlans /> render a complete section on its own.
 */
import type { Plan } from './PricingPlans.astro';

const features = ['10 GB Storage Space', '12 Months of Help', '500 Requests', 'Video Library', 'Guided Courses', 'Image Downloads', 'Own Domain Included'];

/** The plan's feature list with the first `count` features included. */
const upTo = (count: number) => features.map((label, i) => ({ label, included: i < count }));

const cta = { label: 'Try It Free for 14 Days', href: '/pricing' };

export const defaultPlans: Plan[] = [
  { name: 'Free Tier', price: '$0', period: '/ Each Month', features: upTo(3), cta },
  { name: 'Basic Tier', price: '$5', period: '/ Each Month', features: upTo(4), cta },
  { name: 'Popular Tier', price: '$45', period: '/ Each Month', features: upTo(5), cta, featured: true },
  { name: 'Pro Tier', price: '$99', period: '/ Each Month', features: upTo(7), cta },
];
