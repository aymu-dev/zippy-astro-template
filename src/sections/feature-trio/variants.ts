/**
 * Literal Tailwind class maps for the feature trio (never build class names
 * dynamically; Tailwind only finds whole strings). One entry per layout:
 *   dot    ink icon over a green dot, title and text under it (three columns)
 *   tile   accent icon in a soft round tile left of a 20px title
 */

/** Page width: 30px gutters on phones, 42px from 810px, capped at 1260px. */
const container = 'mx-auto w-[min(78.75rem,100%_-_3.75rem)] min-[810px]:w-[min(78.75rem,100%_-_5.25rem)]';

/** Shared item text sizes. */
const title24 =
  'm-0 text-[1.25rem] leading-[1.3] font-semibold tracking-[-0.026rem] text-(--color-ink,#0c1523) min-[810px]:text-[1.5rem] min-[810px]:tracking-[-0.03125rem]';
const text16 = 'mx-0 mb-0 text-[1rem] leading-[1.6] tracking-[-0.01875rem] text-(--color-ink-muted,#3b4147)';

export const layouts = {
  dot: {
    root: 'bg-(--color-bg,#ffffff)',
    inner: `${container} py-[3.75rem] min-[810px]:pt-[6.25rem] min-[810px]:pb-[6.3125rem] min-[1200px]:pt-[6.75rem] min-[1200px]:pb-[7.125rem]`,
    list: 'grid gap-[1.875rem] text-center min-[810px]:grid-cols-3 min-[810px]:gap-x-[1.90625rem] min-[810px]:text-left min-[1200px]:gap-x-[6.46875rem]',
    item: 'flex flex-col items-center min-[810px]:items-start',
    icon: 'dot',
    body: 'mt-[1.5625rem]',
    title: title24,
    text: `mt-[0.625rem] ${text16}`,
  },
  tile: {
    root: 'bg-(--color-bg,#ffffff)',
    inner: `${container} py-[3.75rem] min-[810px]:pt-[6.25rem] min-[810px]:pb-[5.6875rem]`,
    list: 'grid gap-[1.875rem] text-center min-[810px]:grid-cols-3 min-[810px]:gap-x-[2rem] min-[810px]:text-left min-[1200px]:gap-x-[5.34375rem]',
    item: 'flex flex-col items-center gap-[1.5625rem] min-[810px]:flex-row min-[810px]:items-start min-[810px]:gap-4',
    icon: 'tile',
    body: '',
    title:
      'm-0 text-[1.25rem] leading-[1.3] font-semibold tracking-[-0.01875rem] text-(--color-ink,#0c1523) min-[810px]:leading-[1.7]',
    text: `mt-[0.625rem] ${text16}`,
  },
} as const;

export type Layout = keyof typeof layouts;
