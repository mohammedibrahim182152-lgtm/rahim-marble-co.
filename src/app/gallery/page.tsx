import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SectionHeading } from "@/components/site/section-heading";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { GALLERY_CATEGORIES } from "@/lib/validations";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of marble slabs, completed projects, interiors, our manufacturing unit and hand-carved marble handicrafts from Rahim Marble Company.",
};

export const revalidate = 3600;

export default async function GalleryPage() {
  let images: Awaited<ReturnType<typeof prisma.galleryImage.findMany>> = [];
  try {
    images = await prisma.galleryImage.findMany({ orderBy: { order: "asc" } });
  } catch {
    images = [];
  }

  return (
    <section className="section-pad container-max">
      <SectionHeading
        eyebrow="Gallery"
        title="Marble Slabs, Projects & Craftsmanship"
        description="A visual look at our slabs, completed installations, manufacturing process and showroom."
      />
      <div className="mt-10">
        <GalleryGrid images={images} categories={GALLERY_CATEGORIES} />
      </div>
    </section>
  );
}
