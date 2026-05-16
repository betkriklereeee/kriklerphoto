"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface LazyImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  onClick?: () => void;
  priority?: boolean;
}

export default function LazyImage({
  src,
  alt,
  width,
  height,
  className = "",
  onClick,
  priority = false,
}: LazyImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(priority);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (priority) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [priority]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden cursor-pointer group ${className}`}
      style={{ aspectRatio: `${width}/${height}` }}
      onClick={onClick}
    >
      {visible && (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110 lazy-image ${
            loaded ? "loaded" : ""
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onLoad={() => setLoaded(true)}
        />
      )}
      {/* placeholder shimmer while not loaded */}
      {!loaded && (
        <div className="absolute inset-0 bg-white/5 animate-pulse" />
      )}
    </div>
  );
}
