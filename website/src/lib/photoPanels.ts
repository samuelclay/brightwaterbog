import selections from "../data/feature-photos.json";

// Each number is one panel. A single photograph fills the panel and larger
// counts share that space. Long series repeat the ten-photo arrangement.
const layouts = [
  [], [1], [1, 1], [1, 2], [1, 3], [1, 4], [1, 4, 1], [1, 6],
  [1, 6, 1], [1, 4, 4], [1, 9], [1, 9, 1], [1, 6, 1, 4],
  [1, 6, 6], [1, 6, 1, 6], [1, 9, 1, 4], [1, 9, 6], [1, 9, 1, 6], [1, 9, 1, 6, 1],
];
const leads: Record<string, Record<string, string[]>> = selections;

export function photoPanels<T extends {key: string}>(slug: string, era: string, photos: T[]) {
  let count = photos.length;
  const sizes: number[] = [];
  while (count >= layouts.length) {
    sizes.push(1, 9);
    count -= 10;
  }
  sizes.push(...layouts[count]);

  // Reserve the features first, by filename, so catalog reordering or a missing
  // local original never hides an image.
  const pool = photos.slice();
  const featured: T[] = [];
  const slots = sizes.filter(n => n === 1).length;
  for (const file of leads[slug]?.[era] ?? []) {
    if (featured.length === slots) break;
    const i = pool.findIndex(photo => photo.key.endsWith("/" + file));
    if (i >= 0) featured.push(...pool.splice(i, 1));
  }
  // Fill the mosaics in catalog order, preserving the construction sequences.
  let index = 0;
  return sizes.map(size => {
    const items = size === 1 && featured.length ? featured.splice(0, 1) : pool.splice(0, size);
    return items.map(photo => ({ photo, number: ++index }));
  });
}
