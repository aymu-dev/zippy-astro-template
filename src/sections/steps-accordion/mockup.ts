/**
 * Text and figures drawn inside the expenses phone mockup. Invented sample
 * data; change it freely (it is decoration, hidden from screen readers).
 */
export const phone = {
  time: '9:41',
  title: 'In & Out',
  balanceLabel: 'Active Total Balance',
  balance: '$8,420.00',
  trend: 'Up by 4% from last month',
  tabs: ['Expenses', 'Earnings'],
  sort: 'Sort by',
};

/** Glyphs for the transaction rows (24 × 24, filled with the current colour). */
export const glyphs = {
  cloud: 'M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.3 1.6A3.7 3.7 0 0 1 17.3 18z',
  note: 'M9 17.5V6l10-2v11.5a2.5 2.5 0 1 1-1.5-2.3V7.3L10.5 8.7v8.8a2.5 2.5 0 1 1-1.5-2.3z',
  wallet: 'M4 7a2 2 0 0 1 2-2h11v3h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm12 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  food: 'M5 11h14a7 7 0 0 1-14 0zm3-6h1.5v4H8zm3.2-1h1.5v5h-1.5zm3.3 1H16v4h-1.5zM4 19h16v1.5H4z',
  leaf: 'M19 4c-9 0-14 4.5-14 11 0 1.3.3 2.5.8 3.5L4 20.3 5 21.4l1.8-1.8c1 .5 2.1.8 3.2.8C16 20.4 19 14 19 4z',
} as const;

export const rows: { glyph: keyof typeof glyphs; name: string; meta: string; amount: string; date: string }[] = [
  { glyph: 'cloud', name: 'Stashly Plan', meta: 'Subscription', amount: '- $144.00', date: '18 Sept 2019' },
  { glyph: 'note', name: 'Tunely Subscr.', meta: 'Subscription', amount: '- $24.00', date: '12 Sept 2019' },
  { glyph: 'wallet', name: 'ATM Withdrawal', meta: 'Cash Withdraw', amount: '- $32.00', date: '10 Sept 2019' },
  { glyph: 'food', name: 'Crispy Diner', meta: 'Food & Drink', amount: '- $14.00', date: '06 Sept 2019' },
  { glyph: 'leaf', name: 'Tax on Interest', meta: 'Tax & Bill', amount: '- $1.00', date: '04 Sept 2019' },
];
