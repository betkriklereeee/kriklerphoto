// ─── Single swap-point for all image URLs ───────────────────────────────────
// To migrate to Cloudinary (or any CDN), update `getImageUrl` only.
// Nothing else in the codebase constructs image URLs directly.

export interface Photo {
  seed: string;   // stable identifier — becomes part of the URL
  width: number;
  height: number;
  alt: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}

// ─── Categories ─────────────────────────────────────────────────────────────

export const categories: Category[] = [
  { slug: "travel",   name: "Travel",   description: "Journeys across continents" },
  { slug: "portrait", name: "Portrait", description: "Faces and their stories" },
  { slug: "street",   name: "Street",   description: "Life in motion" },
  { slug: "nature",   name: "Nature",   description: "The world untouched" },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

// ─── Image URL factory ───────────────────────────────────────────────────────
// Swap implementation here to switch providers.

export function getImageUrl(
  photo: Pick<Photo, "seed" | "width" | "height">,
  options?: { width?: number; height?: number }
): string {
  const w = options?.width ?? photo.width;
  const h = options?.height ?? photo.height;
  // picsum.photos/seed/{seed}/{width}/{height} always returns the same image
  return `https://picsum.photos/seed/${photo.seed}/${w}/${h}`;
}

// ─── Photo definitions ───────────────────────────────────────────────────────
// Aspect ratios are varied to produce a lively masonry grid.

type AspectPreset = { w: number; h: number };

const aspectSequence: AspectPreset[] = [
  { w: 800, h: 600 },   // landscape 4:3
  { w: 600, h: 900 },   // portrait 2:3
  { w: 900, h: 600 },   // landscape 3:2
  { w: 700, h: 700 },   // square
  { w: 600, h: 850 },   // portrait
  { w: 1000, h: 650 },  // wide landscape
  { w: 650, h: 980 },   // tall portrait
  { w: 850, h: 600 },   // landscape
  { w: 600, h: 750 },   // portrait
  { w: 900, h: 580 },   // landscape
  { w: 680, h: 920 },   // portrait
  { w: 950, h: 620 },   // landscape
];

function buildPhotos(slug: string, count = 12): Photo[] {
  return Array.from({ length: count }, (_, i) => {
    const { w, h } = aspectSequence[i % aspectSequence.length];
    return {
      seed: `${slug}-${i + 1}`,
      width: w,
      height: h,
      alt: `${slug} photo ${i + 1}`,
    };
  });
}

export const photosByCategory: Record<string, Photo[]> = {
  travel:   buildPhotos("travel"),
  portrait: buildPhotos("portrait"),
  street:   buildPhotos("street"),
  nature:   buildPhotos("nature"),
};

export function getCategoryPhotos(slug: string): Photo[] {
  return photosByCategory[slug] ?? [];
}

// The cover photo used for the category tile and the category page header
export function getCoverPhoto(slug: string): Photo {
  return {
    seed: `${slug}-cover`,
    width: 1200,
    height: 800,
    alt: `${slug} cover photo`,
  };
}
