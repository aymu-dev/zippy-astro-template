/**
 * Types and sample defaults of the mockup split. The defaults are the copy of
 * its first usage (the account row on the home page); pages pass their own.
 */

/** Which product mockup the section draws (each lives in ./mockups/). */
export type MockupKind = 'bank' | 'jobs' | 'candidates' | 'trial';

/** A check-marked item: a short title and one sentence. */
export interface CheckItem {
  title: string;
  text: string;
}

export interface Link {
  label: string;
  href: string;
}

export const defaultTitle = ['Money with a', 'simpler toolkit'];

export const defaultItems: CheckItem[] = [
  {
    title: 'Track spending and grow savings',
    text: 'Keep an eye on every purchase and see what remains once your bills are covered.',
  },
  {
    title: 'See and settle all your bills fast',
    text: 'Know where your income arrives from and how much leaves each of your accounts.',
  },
];
