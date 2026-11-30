/**
 * Photos used on the template pages: free Unsplash photos, hotlinked from
 * images.unsplash.com (never shipped as files). Each id is credited in
 * PHOTO-CREDITS.md. The people shown are not the people named on the pages.
 *
 * To use your own photos, replace a `url(...)` call in a content file with any
 * image URL or a file in public/ (e.g. '/images/team/sam.jpg'), or change the
 * id below. Sections fall back to a neutral photo slot when a photo is omitted.
 */
export interface Photo {
  /** Unsplash image id (the part after images.unsplash.com/). */
  id: string;
  alt: string;
  /** Optional focal point (0–1) the crop keeps in view. */
  focus?: { x: number; y: number };
}

export const photos = {
  // Portraits (avatars, testimonials, team)
  suit: { id: 'photo-1600878459138-e1123b37cb30', alt: 'Smiling man in a black suit jacket' },
  glasses: { id: 'photo-1701980889802-55ff39e2e973', alt: 'Smiling man with glasses in a checked shirt' },
  curly: { id: 'photo-1762753674498-73ec49feafc4', alt: 'Young man with curly hair' },
  beardBlue: { id: 'photo-1758523671918-cfe797ba54cb', alt: 'Smiling man with short brown hair and a beard' },
  bald: { id: 'photo-1579983926774-399a9cb765c3', alt: 'Smiling bald man with a beard' },
  navy: { id: 'photo-1757744705465-ea08b0ddc38a', alt: 'Smiling young man in a navy sweater' },
  tee: { id: 'photo-1771584969936-571ef1c3f130', alt: 'Smiling young man in a T-shirt' },
  plaid: { id: 'photo-1758600432277-5c76801e584a', alt: 'Smiling older man in a plaid shirt' },
  beardGlasses: { id: 'photo-1676989880361-091e12efc056', alt: 'Man with a beard and glasses in a dark jacket' },
  crewNeck: { id: 'photo-1590086782792-42dd2350140d', alt: 'Man in a blue crew-neck shirt' },
  lightJacket: { id: 'photo-1655801856582-6e0d4fcb5990', alt: 'Man with a beard in a light jacket' },
  greyBackdrop: { id: 'photo-1592234789031-94bf65f630ed', alt: 'Smiling man against a grey backdrop' },

  // Work scenes (features, about, careers, stories)
  lounge: { id: 'photo-1661983228566-db6f487206d1', alt: 'Bearded man in a lounge chair working on a laptop' },
  teamTable: { id: 'photo-1754531976828-69e42ce4e0d9', alt: 'A team of men gathered around a table with a laptop' },

  // Places and objects (no people)
  phoneWall: { id: 'photo-1714972384975-fbd4f19b1bb3', alt: 'A smartphone against a bright gradient wall' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Hotlinked Unsplash URL for a photo, cropped to the given size (2x for sharp screens). */
export function url(key: PhotoKey, w: number, h?: number): string {
  const p: Photo = photos[key];
  const size = h ? `&w=${w * 2}&h=${h * 2}` : `&w=${w * 2}`;
  const focus = p.focus ? `&crop=focalpoint&fp-x=${p.focus.x}&fp-y=${p.focus.y}` : '';
  return `https://images.unsplash.com/${p.id}?auto=format&fit=crop${focus}${size}&q=75`;
}

/** Square face crop for avatars: Unsplash's `facearea` frames the face. */
export function face(key: PhotoKey, size: number, pad = 2.2): string {
  const p = photos[key];
  return `https://images.unsplash.com/${p.id}?fit=facearea&facepad=${pad}&w=${size * 2}&h=${size * 2}&q=75`;
}

/** Alt text of a photo. */
export const alt = (key: PhotoKey) => photos[key].alt;
