/** Types and sample defaults of the split hero (the product page copy). */

export interface Link {
  label: string;
  href: string;
}

export const defaultTitle = ['See real-time', 'analytics'];

export const defaultText =
  'Zippy hands you the blocks & parts to build a polished, professional site, a landing page or a SaaS admin panel in no time at all.';

export const defaultCta: Link = { label: 'Try It Free for 14 Days', href: '/pricing' };
