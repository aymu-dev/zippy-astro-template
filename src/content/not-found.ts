// Page not found: all copy of the page, one object per section, in page order.
// Brand, menus and footer links live in src/data/site.ts; photos in src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import type NotFound from '../sections/not-found/NotFound.astro';

export const seo = { title: 'Page not found', description: 'The page you are looking for has moved or no longer exists.', noindex: true };


export const main = {
  title: 'Page unavailable',
  text: 'The page you tried to open does not exist here or has been moved somewhere else!',
} satisfies ComponentProps<typeof NotFound>; // @fill not-found
