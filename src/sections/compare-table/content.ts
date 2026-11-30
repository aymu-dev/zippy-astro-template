/**
 * Sample content for the comparison table. Pages pass their own props; these
 * defaults only make <CompareTable /> render a complete section on its own.
 */
import type { CompareRow, ComparePlan } from './CompareTable.astro';

export const defaultTitle: string[] = ['Compare every feature'];

export const defaultPlans: ComparePlan[] = [
  { name: 'Launch', price: '$99/mo' },
  { name: 'Growth', price: '$199/mo' },
  { name: 'Business', price: '$349/mo' },
  { name: 'Corporate', price: '$499/mo' },
];

/** One value per plan: true (included), false (not included) or a text value. */
export const defaultRows: CompareRow[] = [
  { label: 'Shared Inbox', values: [true, true, true, true] },
  { label: 'File Storage', values: ['50GB', '100GB', '500GB', '1TB'] },
  { label: 'Ad Campaigns', values: [true, true, true, true] },
  { label: 'Instant Data Sync', values: [false, true, true, true] },
  { label: 'Team Accounts', values: ['2', '5', '10', 'Unlimited'] },
  { label: 'In-depth Reporting', values: [false, true, true, true] },
];
