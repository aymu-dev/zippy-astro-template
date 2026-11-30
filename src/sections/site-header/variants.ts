/**
 * Literal Tailwind class maps and shared class strings for the site header (never build class
 * names dynamically).
 */

/** Text colour of the bar for each tone: ink links on a light hero, white links on a purple or dark hero. */
export const headerTone = {
  light: 'text-(--color-ink-strong,#070b18)',
  dark: 'text-(--color-accent-ink,#ffffff)',
} as const;

/** Header button for each tone: the purple button on a light hero, a dark ink button on a purple hero. */
export const ctaTone = {
  light: 'bg-(--color-accent,#4c3cff) text-(--color-accent-ink,#ffffff) hover:bg-[color-mix(in_srgb,var(--color-accent,#4c3cff)_88%,#000000)]',
  dark: 'bg-(--color-ink,#0c1523) text-(--color-accent-ink,#ffffff) hover:bg-(--color-ink-strong,#070b18)',
} as const;

/** Burger lines for each tone. While the drawer is open they sit over the white drawer, so they turn ink. */
export const burgerLineTone = {
  light: 'bg-(--color-ink-strong,#070b18)',
  dark: 'bg-(--color-accent-ink,#ffffff) group-aria-expanded/burger:bg-(--color-ink-strong,#070b18)',
} as const;

/** Keyboard focus ring on every header control (2px accent outline, offset 3px, 6px corners). */
export const focusRing =
  'focus-visible:rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#4c3cff)';

/** The dropdown panel: a dark ink panel over the page. No shadow and no outline; the tone sets it apart. */
export const menuPanel = 'bg-(--color-ink,#0c1523) text-(--color-accent-ink,#ffffff)';

/** Keyboard focus ring inside the dark menu: the same 2px outline in light purple, which shows on the dark panel. */
export const menuFocusRing =
  'focus-visible:rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent-light,#b4adff)';

/** Secondary text in the dark menu (descriptions, column titles): white mixed 68% into the panel, about 9:1. */
export const menuMuted = 'text-[color-mix(in_srgb,var(--color-accent-ink,#ffffff)_68%,var(--color-ink,#0c1523))]';

/** Top-level desktop link or trigger: inherits the tone's colour; the current section is underlined. */
export const navLinkTone = {
  active: 'text-inherit underline decoration-2 underline-offset-[6px]',
  idle: 'text-inherit hover:opacity-70',
} as const;

/** Mega menu link: the current page keeps the hover look (a lighter dark tone, light purple text). */
export const megaLinkTone = {
  active: 'bg-[color-mix(in_srgb,var(--color-accent-ink,#ffffff)_10%,var(--color-ink,#0c1523))] text-(--color-accent-light,#b4adff)',
  idle: 'text-inherit',
} as const;

/** Drawer top-level link colour. */
export const drawerLinkTone = {
  active: 'text-(--color-accent,#4c3cff)',
  idle: 'text-inherit',
} as const;

/** Drawer sub-link colour. */
export const drawerSublinkTone = {
  active: 'text-(--color-accent,#4c3cff)',
  idle: 'text-(--color-ink-muted,#3b4147)',
} as const;
