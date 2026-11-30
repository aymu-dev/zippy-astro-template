/**
 * Sample content for the feature trio (the Home 01 row). Pages pass their own
 * props; these defaults only make <FeatureTrio /> render on its own.
 */
import type { Feature } from './FeatureTrio.astro';

export const defaultItems: Feature[] = [
  {
    icon: 'sliders',
    title: 'Control Spending',
    text: 'Set budgets for every category and see at a glance where your money goes each week, so overspending never catches you out.',
  },
  {
    icon: 'pie',
    title: 'Check & Pay Bills',
    text: 'Keep every bill in one list with its due date, then pay it in a tap from any account before late fees start to pile up.',
  },
  {
    icon: 'sliders',
    title: 'Follow Investments',
    text: 'Watch your stocks, funds and savings grow in one simple view, with clear charts that show how each holding moved today.',
  },
];
