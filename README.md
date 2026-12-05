# Zippy: Astro template

**[Live demo](https://zippy.aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=zippy)** · [Template page](https://aymu.dev/templates/zippy?utm_source=github&utm_medium=readme&utm_campaign=zippy) · [More Astro templates on Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=zippy)

Zippy is an original website template for SaaS, fintech and app products: a long landing page plus
product, pricing and customer-story pages. It is built with Astro 7 and Tailwind CSS v4, and composed
of 23 sections that can each be installed on their own.

- Astro 7.4.13 with static output and TypeScript strict
- Tailwind CSS v4 through `@tailwindcss/vite`, with the design tokens in `src/styles/theme.css`
- React islands (`@astrojs/react`) for the menu, accordion, form, count-ups and scroll entrances
- Inter variable font, bundled from npm
- Phones, dashboards, cards and charts coded in HTML, CSS and SVG: no screenshots to keep up to date
- Stripe-style morphing menu panel on desktop, right-hand drawer on mobile
- No external scripts, fonts or CDNs at runtime (hotlinked Unsplash photos are the only remote files)

## Pages

| Route | Page |
| --- | --- |
| `/` | Landing page: phone hero, three features, account split, bills split, stats band, steps accordion, pricing, reviews, app call to action, contact form |
| `/product` | Product: analytics hero, feature row, three product-UI splits, customer quote |
| `/pricing` | Plans (four cards) and a full plan comparison table |
| `/case-study` and `/case-study/<slug>` | Customer stories: figures, nine story cards, and one page per story |
| `/404` | Not-found page |

## Requirements

- Node.js >=22.23.4
- pnpm 11 (`packageManager` is pinned to `pnpm@11.22.0`; run `corepack enable` once)

This folder is its own pnpm root (it has its own `pnpm-workspace.yaml`), so it installs and builds on
its own, also inside another repository.

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server at http://localhost:4321 |
| `pnpm check` | Type-check `.astro` and `.ts` files (`astro check`) |
| `pnpm build` | `astro check`, then build the static site into `dist/` |
| `pnpm build:only` | Build without the type check |
| `pnpm preview` | Serve the built `dist/` locally |

## Structure

```
astro.config.mjs        site URL, static output, Tailwind plugin, React integration
public/                 favicon.svg, og-default.png, robots.txt
src/data/site.ts        site config: brand, logo, menu, header button, footer, contact, socials
src/data/photos.ts      Unsplash photo ids and alt text, url() and face() helpers
src/content/            page content, one typed file per page; stories.ts lists the customer stories
src/lib/nav.ts          builds the header and footer props from src/data/site.ts
src/styles/theme.css    design tokens (colours, fonts, radii)
src/styles/global.css   Tailwind, fonts, tokens and a small base layer
src/layouts/            BaseLayout.astro (document shell) and SiteLayout.astro (header, footer)
src/components/         SeoHead.astro (title, description, canonical, Open Graph, JSON-LD)
src/sections/<name>/    reusable page sections, one folder each
src/pages/              one file per route; pages import sections and spread the content
```

## Customize your site

| To change | Edit |
| --- | --- |
| Brand name, logo, tagline, SEO description | `src/data/site.ts` → `name` (written once) and `site` (`logo.src`, `tagline`, `description`); also `public/favicon.svg` and `public/og-default.png` |
| Header menu (mega menu, dropdowns, plain links) and header button | `src/data/site.ts` → `nav` and `headerCta` |
| Footer columns, blurb, copyright, social links | `src/data/site.ts` → `footerColumns`, `footer`, `socials` |
| Colours, fonts and radii | `src/styles/theme.css` (the Tailwind `@theme static` tokens; in your own markup use the theme utilities such as `bg-accent text-ink rounded-card`). `--color-accent` recolours every button, band, featured plan and figure; `--color-heading-from` / `--color-heading-to` set the heading gradient |
| Font | `src/styles/theme.css` (`--font-sans`, `--font-display`) and the `@fontsource-variable` import in `src/styles/global.css` |
| Page text, prices, features, reviews, figures | `src/content/<page>.ts` (`home.ts`, `product.ts`, `pricing.ts`, `case-study.ts`, `story.ts`, `not-found.ts`) |
| Customer stories | `src/content/stories.ts` (one entry per story: slug, company, title, author, photo); the shared story body is in `src/content/story.ts` |
| People photos | `src/data/photos.ts` (Unsplash ids) and the photo fields in `src/content/` |
| Contact form | `contact` in `src/content/home.ts` (`action` sends it; see Configure) |
| Order of the sections on a page | `src/pages/<page>.astro` (pages only import sections and spread the content) |
| A section's own sample copy (used when a prop is left out) | `content.ts` in the section folder |
| A section's look | the Tailwind utility classes in its `.astro` file; variants are literal class maps in a `variants.ts` next to it |
| Scroll entrances | `SectionMotion.tsx` (+ `use-section-motion.ts`, `motion-classes.ts`) in each section folder: elements marked `data-enter` fade in rising 60px or sliding 60px from the side; all motion stops for visitors who reduce motion |
| Menu, accordion, form, count-ups | the React islands in the section folders: `HeaderMenu.tsx`, `Accordion.tsx`, `DemoForm.tsx`, `CountUp.tsx`, each with its logic in a `use-*.ts` hook |

The brand name is written once. Page copy, page titles and the footer build their text from
`site.name`, so renaming it in `src/data/site.ts` renames it everywhere.

Every object in `src/content/*.ts` is checked against its section's props
(`satisfies ComponentProps<typeof Section>`), so `pnpm check` tells you when a field is misspelled
or has the wrong shape.

### Add a page

1. Create `src/content/<page>.ts` with a `seo` object and one object per section, typed with the
   section's props:

   ```ts
   import type { ComponentProps } from 'astro/types';
   import type PageHeading from '../sections/page-heading/PageHeading.astro';
   export const seo = { title: 'Security', description: 'How we keep your data safe.' };
   export const heading = { title: ['Security at Zippy'] } satisfies ComponentProps<typeof PageHeading>;
   ```

2. Create `src/pages/<page>.astro`, wrap it in `SiteLayout` and compose sections from
   `src/sections/`, spreading the objects from step 1 (see `src/pages/pricing.astro`).
3. Link it from `nav` or `footerColumns` in `src/data/site.ts`.

Each section's props are documented at the top of its `.astro` file (`interface Props`).

## Configure

1. **Site URL.** Set `site` in `astro.config.mjs` to your production URL. It is used for canonical
   links and absolute Open Graph URLs.
2. **Contact form.** The form runs in demo mode: it validates and shows a thank-you message but sends
   nothing. Set its `action` (Formspree, Basin or your own endpoint) in `contact` in
   `src/content/home.ts` to send it. No environment variables are needed.
3. **Fonts.** Inter comes from `@fontsource-variable/inter` and is imported in
   `src/styles/global.css`. To change it, install another `@fontsource-variable/*` package, import it
   there instead, put the family first in `--font-sans` and `--font-display`, and list it in
   `LICENSES.md`.

## Replace the sample content

Everything below is fictional placeholder content. Replace it before you publish:

- product copy on every page and the figures inside the phone and dashboard mockups (`src/content/`
  and each section's `content.ts` / `mockup.ts`);
- review and story authors, their companies and every person photo (see "People photos");
- the sample figures (clients, downloads, projects, years, ratings, "50k+ customers") and the
  "Trusted by …" lines: they are placeholders, not claims about this template or any product;
- prices, plan features and the comparison table;
- the customer stories (`src/content/stories.ts` and the shared body in `src/content/story.ts`);
- the invented company and store names (logos are simple original glyphs);
- contact details, the footer blurb and the static copyright year (`src/data/site.ts`).

## People photos

The pages show free photos from [Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license). They are hotlinked from `images.unsplash.com`, so no
photo file ships in this project. Credits are in `PHOTO-CREDITS.md`.

- `src/data/photos.ts` holds each photo's Unsplash id and alt text, plus `url(key, width, height)`
  (a crop at twice the size for sharp screens) and `face(key, size)` (a square face crop for avatars).
- The content files in `src/content/` pick photos by key; the pages pass them to the sections.
- Sections never import these files. Every photo prop is optional: leave it out and the section shows
  a neutral photo slot in the same size and shape.

The names next to the photos are sample content and the people shown do not endorse this product.
Replace the photos with your own (or with people who agreed to appear) before you publish, and keep the
credits for any Unsplash photo you keep.

## Motion

Headings, text, cards, mockups and photos fade in rising 60px (or sliding 60px in from the side for
paired image and text blocks) as they scroll into view, one after another. The hero plays its entrance
on load, the floating cards in the hero phone drift gently, and the figures count up. The motion runs
in React islands: each section marks the elements it reveals with `data-enter`, and
`SectionMotion.tsx` (with `use-section-motion.ts` and `motion-classes.ts`, copied into every section
that uses them, so a section still installs on its own) reveals them; `CountUp.tsx` counts the figures.
Start states only exist once an island has hydrated. With `prefers-reduced-motion: reduce`, or without
JavaScript, everything shows in its final place.

## Sections

Each folder in `src/sections/` is one section: an `.astro` component plus any helper modules it uses.
Sections:

- take all copy, links and images as props, each with a sample default, so `<HeroPhone />` renders a
  complete section;
- import only files from their own folder, so a section folder can be copied into another
  Astro + Tailwind CSS v4 project and used on its own;
- are styled with Tailwind utility classes that read the theme tokens with built-in fallbacks
  (`bg-(--color-accent,#4c3cff)`), so they look right without this template's tokens and adopt yours
  if you define the same names;
- never restyle the rest of the page;
- work without JavaScript, are keyboard operable and respect `prefers-reduced-motion`.

Sections with an island list `@astrojs/react`, `react` and `react-dom` in `section.json`
`dependencies`.

To reuse a section elsewhere, copy its folder (for example to `src/components/<name>/`), import the
component and pass your own props.

## Add one section to another project

Every section in Zippy is also its own product on Aymu. If you only want the pricing table or the hero in a
site you already have, your AI coding tool can add it for you. Connect the [Aymu MCP server](https://aymu.dev/mcp?utm_source=github&utm_medium=readme&utm_campaign=zippy&utm_content=mcp)
(it signs you in through your browser, no API key) or run:

```bash
npx aymu add section <section id>
```

Browse [Zippy's sections on aymu.dev](https://aymu.dev/library/sections?template=zippy&utm_source=github&utm_medium=readme&utm_campaign=zippy&utm_content=sections). Sign in with a free
account and each section's page gives you its install command and a ready prompt. You see the planned file
changes before anything is written.

## Deploy

`pnpm build` writes a static site to `dist/`. Upload that folder to any static host. Set `site` in
`astro.config.mjs` first.

## More templates in this style

Zippy is free. These paid templates on Aymu have a similar look, and come with the same section by section
install.

<table><tr>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/appy?utm_source=github&utm_medium=readme&utm_campaign=zippy&utm_content=more-appy"><img src="https://media.aymu.dev/media/ast_01m8dwmw0ne830c77m3hm32jsa/1280.png" alt="Appy Astro template"></a><br><b>Appy</b><br>Finance app site built around phone mockups</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/boost?utm_source=github&utm_medium=readme&utm_campaign=zippy&utm_content=more-boost"><img src="https://media.aymu.dev/media/ast_01m8dxe55c5vyzj4g9nw91vrgp/1280.png" alt="Boost Astro template"></a><br><b>Boost</b><br>Fintech SaaS in deep green, with three home layouts</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/tasky?utm_source=github&utm_medium=readme&utm_campaign=zippy&utm_content=more-tasky"><img src="https://media.aymu.dev/media/ast_01m8e40z7f3f2xnyz1dfzd9xj0/1280.png" alt="Tasky Astro template"></a><br><b>Tasky</b><br>Bright task app SaaS with dashboard mockups</td>
</tr></table>

See all of them at [aymu.dev](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=zippy&utm_content=more-all).

## Licence

The template code is free under the [MIT License](LICENSE), for personal and commercial projects.
Photos come from Unsplash (see [PHOTO-CREDITS.md](PHOTO-CREDITS.md)) and fonts keep their own
licences (see [LICENSES.md](LICENSES.md)).

Zippy is one of the free templates from [Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=zippy),
a library of Astro templates and sections you can also install with your AI coding tool.

## Support

Questions or bug reports: open an issue in this repository or email support@aymu.dev.
