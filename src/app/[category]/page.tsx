import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  categories,
  getCategoryBySlug,
  getCategoryPhotos,
  getCoverPhoto,
  getImageUrl,
} from "@/lib/photos";
import Nav from "@/components/Nav";
import PhotoGrid from "@/components/PhotoGrid";

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: `${cat.name} — Krikler Photo`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const photos = getCategoryPhotos(cat!.slug);
  const cover = getCoverPhoto(cat!.slug);
  const headerSrc = getImageUrl(cover, { width: 1600, height: 700 });

  return (
    <main className="bg-canvas min-h-screen">
      <Nav />

      {/* Category header */}
      <header className="relative h-[55vh] flex items-end overflow-hidden">
        <Image
          src={headerSrc}
          alt={cover.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-black/30 to-black/50" />

        <div className="relative z-10 px-6 md:px-12 pb-12 w-full">
          <Link
            href="/"
            className="font-sans text-xs tracking-[0.2em] uppercase text-white/40 hover:text-white/80 transition-colors mb-6 block"
          >
            ← All Collections
          </Link>
          <h1 className="font-playfair text-6xl md:text-8xl text-white tracking-wide">
            {cat.name}
          </h1>
          <p className="font-sans text-sm text-white/40 mt-3 tracking-wide">
            {cat.description} &nbsp;·&nbsp; {photos.length} photographs
          </p>
        </div>
      </header>

      {/* Photo grid */}
      <PhotoGrid photos={photos} />

      <footer className="border-t border-white/10 py-10 text-center mt-8">
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/20">
          © {new Date().getFullYear()} Krikler Photo
        </p>
      </footer>
    </main>
  );
}
