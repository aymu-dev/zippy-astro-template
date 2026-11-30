/**
 * Sample content for the stats band. Pages pass their own props; these
 * defaults only make <StatsBand /> render a complete section on its own.
 */
import type { Stat } from './StatsBand.astro';

export const defaultStats: Stat[] = [
  { value: '36K+', label: 'Happy clients worldwide' },
  { value: '94%', label: 'Total download growth' },
  { value: '64K+', label: 'Projects completed in full' },
];
