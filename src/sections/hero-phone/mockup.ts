/**
 * Text and figures drawn inside the hero's phone mockup and its floating card.
 * Invented sample data; change it freely (the mockup is decoration, hidden from
 * screen readers).
 */
export const phone = {
  time: '9:41',
  greeting: 'Welcome Back,',
  user: 'Marco Valente',
  initials: 'MV',
  card: { label: 'Balance', date: 'Today, 08 Sept 2019', amount: '$6,420.00', trend: 'up by 2% from last month', mark: 'zippy' },
  nextCard: { label: 'Bank', date: 'Today', amount: '$4,180', trend: 'Down' },
  listTitle: 'Recent Transactions',
};

/** Glyphs for the transaction rows (24 × 24, filled with the current colour). */
export const glyphs = {
  cloud: 'M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.3 1.6A3.7 3.7 0 0 1 17.3 18z',
  note: 'M9 17.5V6l10-2v11.5a2.5 2.5 0 1 1-1.5-2.3V7.3L10.5 8.7v8.8a2.5 2.5 0 1 1-1.5-2.3z',
  play: 'M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm7 1.5v7l6-3.5z',
  bag: 'M5 8h14l-1.2 12H6.2zm4 0V6.5a3 3 0 0 1 6 0V8h-1.6V6.5a1.4 1.4 0 0 0-2.8 0V8z',
} as const;

export const rows: { glyph: keyof typeof glyphs; name: string; meta: string; amount: string; date: string; income?: boolean }[] = [
  { glyph: 'cloud', name: 'Stashly Plan', meta: 'Subscription', amount: '- $144.00', date: '18 Sept 2019' },
  { glyph: 'note', name: 'Tunely Subscr.', meta: 'Subscription', amount: '- $24.00', date: '12 Sept 2019' },
  { glyph: 'play', name: 'Viewly Ads.', meta: 'Income', amount: '+ $32.00', date: '10 Sept 2019', income: true },
  { glyph: 'bag', name: 'Corner Market', meta: 'Groceries', amount: '- $18.00', date: '08 Sept 2019' },
];
