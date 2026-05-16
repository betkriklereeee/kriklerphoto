"use client";

import { useState } from "react";
import type { Photo } from "@/lib/photos";
import { getImageUrl } from "@/lib/photos";
import LazyImage from "./LazyImage";
import Lightbox from "./Lightbox";

interface PhotoGridProps {
  photos: Photo[];
}

export default function PhotoGrid({ photos }: PhotoGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="masonry px-2 md:px-6 py-6">
        {photos.map((photo, i) => (
          <div key={photo.seed} className="masonry-item">
            <LazyImage
              src={getImageUrl(photo)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority={i < 4}
              onClick={() => setLightboxIndex(i)}
            />
          </div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
