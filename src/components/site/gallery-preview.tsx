import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "./section-heading";

export type GalleryItem = { id: string; title: string; url: string; category: string };

export function GalleryPreview({ images }: { images: GalleryItem[] }) {
  if (images.length === 0) return null;

  return (
    <section className="section-pad container-max">
      <SectionHeading
        eyebrow="Gallery"
        title="A Closer Look at Our Work"
        description="Slabs, showroom, manufacturing and finished projects — a glimpse into what we do."
        align="center"
        className="mx-auto"
      />

      <div className="mt-12 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <div
            key={img.id}
            className="relative block w-full overflow-hidden rounded-sm break-inside-avoid"
            style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/3" }}
          >
            <Image
              src={img.url}
              alt={img.title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 640px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/gallery" className="btn-secondary">
          View Full Gallery
        </Link>
      </div>
    </section>
  );
}
