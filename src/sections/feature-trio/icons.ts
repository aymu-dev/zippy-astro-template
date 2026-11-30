/**
 * Line icons for the feature items (24 × 24 view box, stroked in the current
 * colour by FeatureIcon.astro). Each entry is a list of SVG path `d` strings.
 */
export const icons = {
  sliders: ['M6 3v10', 'M6 17v4', 'M8 15a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', 'M12 3v2', 'M12 9v12', 'M14 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', 'M18 3v8', 'M18 15v6', 'M20 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'],
  pie: ['M11 3.5a8.5 8.5 0 1 0 9.5 9.5H11z', 'M14 2a8 8 0 0 1 8 8h-8z', 'M14 10h7'],
  chart: ['M3 20h18', 'M6 16v-4', 'M11 16V8', 'M16 16v-6', 'M4 9l5-4 4 3 7-5'],
  bolt: ['M13 2 4 14h7l-1 8 9-12h-7z'],
  download: ['M12 4v11', 'M7 10l5 5 5-5', 'M5 20h14'],
  apps: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M17 14v6', 'M14 17h6'],
} as const;

export type IconName = keyof typeof icons;
