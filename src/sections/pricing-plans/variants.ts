/**
 * Literal Tailwind class maps for the plan cards (never build class names
 * dynamically; Tailwind only finds whole strings). `plain` is a grey card on
 * the white page; `featured` is the purple card.
 */
export const cardTones = {
  plain: {
    card: 'bg-(--color-surface,#f5f7f9) text-(--color-ink,#0c1523)',
    period: 'text-(--color-ink,#0c1523)',
    rule: 'border-(--color-line,#e6e9ee)',
    excluded: 'text-(--color-ink-soft,#626a75)',
    button:
      'bg-(--color-accent,#4c3cff) text-(--color-accent-ink,#ffffff) hover:bg-[color-mix(in_srgb,var(--color-accent,#4c3cff)_88%,black)] focus-visible:outline-(--color-accent,#4c3cff)',
  },
  featured: {
    card: 'bg-(--color-accent,#4c3cff) text-(--color-accent-ink,#ffffff)',
    period: 'text-(--color-surface,#f5f7f9)',
    rule: 'border-[color-mix(in_srgb,var(--color-accent-ink,#ffffff)_30%,transparent)]',
    excluded: 'text-[color-mix(in_srgb,var(--color-accent-ink,#ffffff)_82%,var(--color-accent,#4c3cff))]',
    button:
      'bg-(--color-bg,#ffffff) text-(--color-ink,#0c1523) hover:bg-(--color-surface,#f5f7f9) focus-visible:outline-(--color-accent-ink,#ffffff)',
  },
} as const;

export type CardTone = keyof typeof cardTones;
