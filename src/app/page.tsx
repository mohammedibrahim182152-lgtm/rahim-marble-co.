import { Hero } from "@/components/site/hero";
import { AboutPreview } from "@/components/site/about-preview";
import { FeaturedProducts } from "@/components/site/featured-products";
import { WhyChooseUs } from "@/components/site/why-choose-us";
import { GalleryPreview } from "@/components/site/gallery-preview";
import { ProcessSection } from "@/components/site/process-section";
import { TestimonialsSlider } from "@/components/site/testimonials-slider";
import { CtaSection } from "@/components/site/cta-section";
import { VeinDivider } from "@/components/site/vein-divider";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600;

async function getHomeData() {
  try {
    const [featuredProducts, galleryImages, testimonials] = await Promise.all([
      prisma.product.findMany({
        where: { featured: true },
        take: 6,
        orderBy: { createdAt: "desc" },
      }),
      prisma.galleryImage.findMany({
        take: 6,
        orderBy: { order: "asc" },
      }),
      prisma.testimonial.findMany({
        where: { featured: true },
        take: 6,
        orderBy: { createdAt: "desc" },
      }),
    ]);
    return { featuredProducts, galleryImages, testimonials };
  } catch {
    return { featuredProducts: [], galleryImages: [], testimonials: [] };
  }
}

export default async function HomePage() {
  const { featuredProducts, galleryImages, testimonials } = await getHomeData();

  return (
    <>
      <Hero />
      <AboutPreview />
      <VeinDivider />
      <FeaturedProducts products={featuredProducts} />
      <WhyChooseUs />
      <GalleryPreview images={galleryImages} />
      <ProcessSection />
      <TestimonialsSlider
        items={testimonials.map((t) => ({ id: t.id, name: t.name, role: t.role, content: t.content, rating: t.rating }))}
      />
      <CtaSection />
    </>
  );
}
