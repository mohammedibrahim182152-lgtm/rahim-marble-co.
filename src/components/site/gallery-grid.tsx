"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryImageData = { id: string; title: string; category: string; url: string };

export function GalleryGrid({
  images,
  categories,
}: {
  images: GalleryImageData[];
  categories: readonly string[];
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory ? images.filter((i) => i.category === activeCategory) : images;

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const nav = (dir: 1 | -1) => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + dir + filtered.length) % filtered.length);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            !activeCategory ? "border-ink bg-ink text-marble-50" : "border-ink/15 text-ink/70 hover:border-ink"
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === cat ? "border-ink bg-ink text-marble-50" : "border-ink/15 text-ink/70 hover:border-ink"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-ink/55">No images in this category yet.</p>
      ) : (
        <div className="mt-10 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {filtered.map((img, i) => (
            <button
              key={img.id}
              onClick={() => openLightbox(i)}
              className="relative block w-full overflow-hidden rounded-sm break-inside-avoid focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass-500"
              style={{ aspectRatio: i % 4 === 0 ? "3/4" : i % 3 === 0 ? "1/1" : "4/3" }}
            >
              <Image
                src={img.url}
                alt={img.title}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 text-left text-xs font-medium text-marble-50 opacity-0 transition-opacity hover:opacity-100">
                {img.title}
              </span>
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            aria-label="Close"
            onClick={closeLightbox}
            className="absolute right-6 top-6 text-marble-50 hover:text-brass-400"
          >
            <X size={28} />
          </button>
          <button
            aria-label="Previous image"
            onClick={() => nav(-1)}
            className="absolute left-4 text-marble-50 hover:text-brass-400 sm:left-8"
          >
            <ChevronLeft size={32} />
          </button>
          <div className="relative h-[70vh] w-full max-w-3xl">
            <Image
              src={filtered[lightboxIndex].url}
              alt={filtered[lightboxIndex].title}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <button
            aria-label="Next image"
            onClick={() => nav(1)}
            className="absolute right-4 text-marble-50 hover:text-brass-400 sm:right-8"
          >
            <ChevronRight size={32} />
          </button>
          <p className="absolute bottom-6 text-sm text-marble-100/80">{filtered[lightboxIndex].title}</p>
        </div>
      )}
    </div>
  );
}
