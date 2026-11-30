// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  // Replace with your production URL. It is used for canonical links and
  // absolute Open Graph URLs.
  site: 'https://www.example.com',
  output: 'static',
  // React powers the interactive islands (menus, accordions, forms, count-ups and scroll reveals).
  integrations: [react()],
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
