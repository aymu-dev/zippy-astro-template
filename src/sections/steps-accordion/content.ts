/**
 * Sample content for the steps accordion (the Home 01 copy). Pages pass their
 * own props; these defaults only make <StepsAccordion /> render on its own.
 */
import type { Step } from './StepsAccordion.astro';

export const defaultTitle = ['Begin the app', 'in a few steps'];

export const defaultText =
  'Sign up, link your accounts and set your first budget. It only takes minutes, and the app guides you through every step.';

export const defaultSteps: Step[] = [
  {
    title: 'Download the app on your phone today',
    text: "Find Zippy in your phone's app store, install it in seconds and sign up with just your email address and a strong password.",
  },
  {
    title: 'Link your bank and every card account',
    text: 'Connect your bank and cards through a secure, read-only link, so every payment shows up in one place within a few minutes.',
  },
  {
    title: 'Set a monthly budget and track it live',
    text: 'Choose how much to spend on each category, and the app warns you before you go over, so the month ends with money to spare.',
  },
];
