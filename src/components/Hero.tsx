import Image from "next/image";
import Link from "next/link";
import { getImageUrl, getCoverPhoto } from "@/lib/photos";

export default function Hero() {
  const cover = getCoverPhoto("travel");
  const src = getImageUrl(cover, { width: 1920, height: 1080 });

  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src={src}
        alt={cover.alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 select-none">
        <p className="font-sans text-xs tracking-[0.4em] uppercase text-white/60 mb-6">
          Photography
        </p>
        <h1 className="font-playfair text-[12vw] md:text-[9rem] lg:text-[11rem] leading-none tracking-tight text-white uppercase">
          Krikler
        </h1>
        <p className="font-sans text-sm tracking-[0.3em] uppercase text-white/50 mt-6">
          Travel &nbsp;·&nbsp; Portrait &nbsp;·&nbsp; Street &nbsp;·&nbsp; Nature
        </p>

        <Link
          href="#categories"
          className="inline-block mt-14 text-xs tracking-[0.25em] uppercase text-white/40 hover:text-white/80 transition-colors"
          aria-label="Scroll to categories"
        >
          <span className="block mb-2">Explore</span>
          <span className="block text-xl animate-bounce">↓</span>
        </Link>
      </div>
    </section>
  );
}
