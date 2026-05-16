import Image from "next/image";
import Link from "next/link";
import { categories, getCoverPhoto, getImageUrl } from "@/lib/photos";

export default function CategoryGrid() {
  return (
    <section id="categories" className="bg-canvas px-4 md:px-8 py-16 md:py-24">
      <p className="font-sans text-xs tracking-[0.3em] uppercase text-white/30 text-center mb-12">
        Collections
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-7xl mx-auto">
        {categories.map((cat) => {
          const cover = getCoverPhoto(cat.slug);
          const src = getImageUrl(cover, { width: 900, height: 600 });

          return (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="group relative block overflow-hidden aspect-[4/3] bg-white/5"
            >
              <Image
                src={src}
                alt={cover.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

              {/* Category label */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <h2 className="font-playfair text-4xl md:text-5xl text-white tracking-wide">
                  {cat.name}
                </h2>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/50 mt-2 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {cat.description} →
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
