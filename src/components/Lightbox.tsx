"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Photo } from "@/lib/photos";
import { getImageUrl } from "@/lib/photos";

interface LightboxProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}

export default function Lightbox({ photos, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => setMounted(true), []);

  const prev = useCallback(() =>
    setIndex((i) => (i - 1 + photos.length) % photos.length), [photos.length]);

  const next = useCallback(() =>
    setIndex((i) => (i + 1) % photos.length), [photos.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    touchStartX.current = null;
  };

  const photo = photos[index];
  const src = getImageUrl(photo, { width: 1400, height: 1000 });

  if (!mounted) return null;

  return createPortal(
    <div
      className="lightbox-overlay fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close */}
      <button
        className="absolute top-5 right-6 text-white/50 hover:text-white text-3xl transition-colors z-10 font-light"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>

      {/* Counter */}
      <span className="absolute top-6 left-1/2 -translate-x-1/2 font-sans text-xs tracking-[0.2em] text-white/30 uppercase">
        {index + 1} / {photos.length}
      </span>

      {/* Prev */}
      <button
        className="absolute left-4 md:left-8 text-white/40 hover:text-white text-4xl transition-colors z-10 p-4"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous photo"
      >
        ‹
      </button>

      {/* Image */}
      <div
        className="relative max-h-[88vh] max-w-[90vw] w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          key={src}
          className="lightbox-img relative"
          style={{
            width: "min(90vw, calc(88vh * " + photo.width / photo.height + "))",
            height: "min(88vh, calc(90vw * " + photo.height / photo.width + "))",
          }}
        >
          <Image
            src={src}
            alt={photo.alt}
            fill
            priority
            className="object-contain"
            sizes="90vw"
          />
        </div>
      </div>

      {/* Next */}
      <button
        className="absolute right-4 md:right-8 text-white/40 hover:text-white text-4xl transition-colors z-10 p-4"
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next photo"
      >
        ›
      </button>
    </div>,
    document.body
  );
}
