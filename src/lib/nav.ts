// Builds the props of the site-wide sections (header and footer) from src/data/site.ts, so every
// page passes the same values:
//   <SiteHeader slot="header" {...getHeaderProps(Astro.url.pathname)} />
import { contact, footer, footerColumns, headerCta, nav, site, socials } from '../data/site';

export function getHeaderProps(currentPath: string) {
  return {
    brand: site.name,
    homeHref: site.homeHref,
    logoSrc: site.logo.src,
    nav,
    cta: headerCta,
    currentPath,
  };
}

export function getFooterProps() {
  return {
    brand: site.name,
    homeHref: site.homeHref,
    logoSrc: site.logo.src,
    blurb: footer.blurb,
    columns: footerColumns,
    socials,
    copyright: footer.copyright,
  };
}

export { contact, site, socials };
