/**
 * Sample content for the site footer. Pages pass the site's own values
 * (src/lib/nav.ts builds them from src/data/site.ts); these defaults only make
 * <SiteFooter /> render a complete footer on its own.
 */
import type { FooterColumn, Social } from './SiteFooter.astro';

export const defaultBlurb = 'Zippy hands you the sections and parts you need to launch a polished modern website.';

export const defaultColumns: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'Overview', href: '/' },
      { label: 'Product', href: '/product' },
      { label: 'Stories', href: '/case-study' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Plans', href: '/pricing' },
      { label: 'Compare Plans', href: '/pricing#compare' },
      { label: 'Reviews', href: '/#reviews' },
    ],
  },
  {
    title: 'Get Started',
    links: [
      { label: 'Free Trial', href: '/pricing' },
      { label: 'Read A Story', href: '/case-study' },
      { label: 'Talk To Us', href: '/#contact' },
    ],
  },
];

export const defaultSocials: Social[] = [
  { label: 'X', href: 'https://x.com/', icon: 'x' },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
];

export const defaultCopyright = '© 2024 Zippy. Every right reserved, made with care worldwide.';
