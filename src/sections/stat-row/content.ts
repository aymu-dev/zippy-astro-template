/**
 * Sample content for the stat row (the stories page). Pages pass their own
 * props; these defaults only make <StatRow /> render on its own.
 */
export interface Stat {
  /** The figure as shown, e.g. "86k" or "4.8"; it counts up from 0 on scroll. */
  value: string;
  /** Caption under the figure; a "\n" breaks the line from 810px. */
  label: string;
}

export const defaultStats: Stat[] = [
  { value: '15', label: 'Years in\nthe market' },
  { value: '86k', label: 'Happy customers everywhere' },
  { value: '30k', label: 'Projects delivered to date' },
  { value: '4.8', label: 'Average client rating' },
];
