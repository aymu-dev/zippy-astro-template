/**
 * Types and sample content for the site header. Pages pass their own menu (see
 * src/data/site.ts); these defaults only make <SiteHeader /> render on its own.
 */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  /** Dropdown links; an entry with its own children becomes a nested list. */
  children?: NavItem[];
  /** Mega menu: link columns (a column with an empty title continues the one before). */
  mega?: { columns: { title: string; links: NavItem[] }[] };
}

export interface Link {
  label: string;
  href: string;
}

export const defaultNav: NavItem[] = [
  {
    label: 'Explore',
    href: '/',
    mega: {
      columns: [
        {
          title: 'Landing page',
          links: [
            { label: 'Overview', href: '/' },
            { label: 'Features', href: '/#features' },
          ],
        },
        {
          title: 'Inner pages',
          links: [
            { label: 'Product', href: '/product' },
            { label: 'Plans', href: '/pricing' },
          ],
        },
      ],
    },
  },
  { label: 'Plans', href: '/pricing' },
  { label: 'Contact Us', href: '/#contact' },
];
