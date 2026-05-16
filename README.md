# Krikler Photo

Bold, editorial-style photography portfolio built with Next.js 14 + Tailwind CSS.

## Running locally

```bash
npm install
npm run dev        # → http://localhost:3000
```

## Project structure

```
src/
  app/
    page.tsx            Homepage (hero + category grid)
    [category]/page.tsx Category pages (statically generated)
    layout.tsx          Root layout, fonts
    globals.css         Global styles, masonry, lightbox animations
  components/
    Hero.tsx            Full-bleed hero section
    CategoryGrid.tsx    4-tile category grid on homepage
    PhotoGrid.tsx       Masonry grid + lightbox controller
    Lightbox.tsx        Full-screen lightbox (keyboard + swipe)
    LazyImage.tsx       Intersection-observer lazy-load with fade
    Nav.tsx             Minimal fixed navigation
  lib/
    photos.ts           ALL image URL logic lives here ← swap point
```

## Adding a new category

1. Open `src/lib/photos.ts`
2. Add an entry to the `categories` array:
   ```ts
   { slug: "architecture", name: "Architecture", description: "Built worlds" }
   ```
3. The `buildPhotos("architecture")` call is handled automatically.
4. Next.js `generateStaticParams` will pick it up — no other changes needed.

## Swapping picsum.photos for real photos / Cloudinary

Everything goes through `getImageUrl()` in `src/lib/photos.ts`. Replace the function body:

```ts
// Cloudinary example
export function getImageUrl(photo, options) {
  const w = options?.width ?? photo.width;
  const h = options?.height ?? photo.height;
  return `https://res.cloudinary.com/YOUR_CLOUD/image/upload/w_${w},h_${h},c_fill,q_auto,f_auto/${photo.seed}`;
}
```

For real photos, update the `photosByCategory` entries to use your actual Cloudinary public IDs (or whatever stable identifier your CDN uses) as the `seed` field.

## Deploying

### Vercel
```bash
npx vercel
```

### Netlify
```bash
npx netlify deploy --build
```

Or connect the repo via the Vercel/Netlify dashboard — zero config needed, Next.js is auto-detected.

## Lightbox keyboard controls

| Key        | Action        |
|------------|---------------|
| `→` / `←` | Next / Prev   |
| `Esc`      | Close         |
| Swipe      | Next / Prev (mobile) |
