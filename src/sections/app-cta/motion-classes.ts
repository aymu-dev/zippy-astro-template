/**
 * Entrance classes matching the design's appear effects. Each string is complete and literal,
 * so Tailwind sees every class. Put one on an element together with a `data-enter` attribute
 * (and `data-stagger="<group>"` to stagger it with its siblings): SectionMotion.tsx flips
 * `data-enter` from `hidden` to `shown` when the element enters the viewport. Without
 * JavaScript, or with reduced motion, the attribute stays empty and the element shows in place.
 *
 * rise: fades in from 60px lower. fromLeft / fromRight: fades in from 60px to the side.
 * fade: fades in where it stands.
 * Timing: opacity 0.7s, translate 0.9s, cubic-bezier(0.22, 1, 0.36, 1), 90ms per stagger step.
 */
const timing =
  'in-data-[motion=on]:[transition:opacity_0.7s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms),translate_0.9s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms)]';

export const motion = {
  rise: `data-[enter=hidden]:translate-y-[60px] data-[enter=hidden]:opacity-0 ${timing}`,
  fromLeft: `data-[enter=hidden]:-translate-x-[60px] data-[enter=hidden]:opacity-0 ${timing}`,
  fromRight: `data-[enter=hidden]:translate-x-[60px] data-[enter=hidden]:opacity-0 ${timing}`,
  fade: `data-[enter=hidden]:opacity-0 ${timing}`,
} as const;
