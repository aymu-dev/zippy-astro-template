// Plans: all copy of the page, one object per section, in page order.
// Brand, menus and footer links live in src/data/site.ts; photos in src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import type PageHeading from '../sections/page-heading/PageHeading.astro';
import type PricingPlans from '../sections/pricing-plans/PricingPlans.astro';
import type CompareTable from '../sections/compare-table/CompareTable.astro';

export const seo = { title: 'Plans', description: 'Simple Zippy plans for teams of every size, with a full feature comparison and a 14-day free trial.' };


export const heading = {
  title: ['Clear pricing for', 'companies of all sizes'],
  text: 'Zippy hands you the blocks and parts you need to launch a polished site, product page or admin dashboard for any SaaS.',
} satisfies ComponentProps<typeof PageHeading>; // @fill page-heading

const planFeatures = ['10 GB Storage Space', '12 Months of Help', '500 Requests', 'Video Library', 'Guided Courses', 'Image Downloads', 'Own Domain Included'];
/** The plan's feature list with the first `count` features included. */
const upTo = (count: number) => planFeatures.map((label, i) => ({ label, included: i < count }));
const trial = { label: 'Try It Free for 14 Days', href: '/pricing' };

export const plans = {
  srTitle: 'Plans and prices',
  plans: [
    { name: 'Free Tier', price: '$0', period: '/ Each Month', features: upTo(3), cta: trial },
    { name: 'Basic Tier', price: '$5', period: '/ Each Month', features: upTo(4), cta: trial },
    { name: 'Popular Tier', price: '$45', period: '/ Each Month', features: upTo(5), cta: trial, featured: true },
    { name: 'Pro Tier', price: '$99', period: '/ Each Month', features: upTo(7), cta: trial },
  ],
} satisfies ComponentProps<typeof PricingPlans>; // @fill pricing-plans

export const compare = {
  id: 'compare',
  title: ['Compare every feature'],
  plans: [
    { name: 'Launch', price: '$99/mo' },
    { name: 'Growth', price: '$199/mo' },
    { name: 'Business', price: '$349/mo' },
    { name: 'Corporate', price: '$499/mo' },
  ],
  rows: [
    { label: 'Shared Inbox', values: [true, true, true, true] },
    { label: 'File Storage', values: ['50GB', '100GB', '500GB', '1TB'] },
    { label: 'Ad Campaigns', values: [true, true, true, true] },
    { label: 'Instant Data Sync', values: [false, true, true, true] },
    { label: 'Team Accounts', values: ['2', '5', '10', 'Unlimited'] },
    { label: 'In-depth Reporting', values: [false, true, true, true] },
  ],
} satisfies ComponentProps<typeof CompareTable>; // @fill compare-table
