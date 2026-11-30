/**
 * Site configuration: the ONE place for the brand, logo, navigation (the
 * "Explore" mega menu and plain links), the header button, footer, contact
 * details and social links.
 * The layout, the SEO head, the header, the footer and the page content files
 * (src/content/) read from here, so a change in this file shows up on every
 * page.
 *
 * Sections never import this file (they must stay installable on their own);
 * pages pass these values to them as props (src/lib/nav.ts builds the header
 * and footer props).
 */

/** Your brand name, written once. Used in the header, footer, titles, SEO tags and page copy. */
const name = 'Zippy';

export const site = {
  name,
  /** Short line used in the home page <title>; empty uses the name alone. */
  tagline: 'Money tools for everyday life',
  description: `${name} is a money app for everyday life: track spending, pay bills and watch your savings grow in one simple place.`,
  /** BCP 47 language tag for <html lang> and og:locale. */
  locale: 'en',
  /** <meta name="theme-color">; keep it equal to --color-bg in src/styles/theme.css. */
  themeColor: '#ffffff',
  /** Default social image (1200×630) in public/, e.g. '/og-default.png'. null omits og:image. */
  ogImage: '/og-default.png' as string | null,
  /** Where the logo links to. */
  homeHref: '/',
  /**
   * Logo. `src: null` draws the built-in Zippy mark (a purple tile with a white
   * double zigzag) next to the lowercase name. To use your own logo, put the
   * file in public/ and set e.g. src: '/logo.svg' (the name is then only read
   * by screen readers). Also replace public/favicon.svg.
   */
  logo: { src: null as string | null },
} as const;

export type Link = { label: string; href: string };

/** Contact details (the contact section on the landing page). */
export const contact = {
  email: 'hello@example.com',
  address: ['4517 Harbor Lane, Suite 12', 'Portland, Oregon 97205'],
};

/** Social profiles (footer icons and the "Follow us" column). Remove a line to hide it. */
export const socials: (Link & { icon: 'x' | 'facebook' | 'instagram' | 'github' | 'linkedin' })[] = [
  { label: 'X', href: 'https://x.com/', icon: 'x' },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
];

/**
 * A header menu entry: a plain link, a dropdown (`children`, which may hold one
 * nested level) or a mega menu (`mega`). Every dropdown and mega menu opens in
 * one morphing panel on desktop, and as an accordion in the mobile drawer.
 */
export interface NavEntry {
  label: string;
  href: string;
  description?: string;
  children?: NavEntry[];
  mega?: { columns: { title: string; links: NavEntry[] }[] };
}

export const nav: NavEntry[] = [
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
            { label: 'Reviews', href: '/#reviews' },
            { label: 'Contact', href: '/#contact' },
          ],
        },
        {
          title: 'Inner pages',
          links: [
            { label: 'Product', href: '/product' },
            { label: 'Plans', href: '/pricing' },
            { label: 'Stories', href: '/case-study' },
          ],
        },
      ],
    },
  },
  { label: 'Plans', href: '/pricing' },
  { label: 'Contact Us', href: '/#contact' },
];

/** Header button. Set to null to hide it. */
export const headerCta: Link | null = { label: 'Get This Template', href: '/pricing' };

/** Footer link columns, shared by every footer layout. */
export const footerColumns: { title: string; links: Link[] }[] = [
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
      { label: 'Read A Story', href: '/case-study/velora-hits-its-revenue-goals-faster' },
      { label: 'Talk To Us', href: '/#contact' },
    ],
  },
];

/** Footer: blurb under the logo, copyright line. */
export const footer = {
  blurb: `${name} hands you the sections and parts you need to launch a polished modern website.`,
  /** Copyright line: update the year, or use `© ${new Date().getFullYear()} ${name}…`. */
  copyright: `© 2024 ${name}. Every right reserved, made with care worldwide.`,
};
