import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { PRODUCT_CATEGORIES } from "@/lib/validations";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Marble & Stone Products",
  description:
    "Browse Rahim Marble Company's collection of Makrana marble, Indian marble, imported marble, onyx, granite and handcrafted marble products.",
};

export const revalidate = 3600;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  let products: Awaited<ReturnType<typeof prisma.product.findMany>> = [];
  try {
    products = await prisma.product.findMany({
      where: category ? { category } : undefined,
      orderBy: { createdAt: "desc" },
    });
  } catch {
    products = [];
  }

  return (
    <section className="section-pad container-max">
      <SectionHeading
        eyebrow="Our Collection"
        title="Marble, Stone & Handicraft"
        description="Explore our full range of premium marble, granite, onyx and hand-carved stone products, sourced and manufactured for every kind of project."
      />

      <div className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            !category ? "border-ink bg-ink text-marble-50" : "border-ink/15 text-ink/70 hover:border-ink"
          )}
        >
          All
        </Link>
        {PRODUCT_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/products?category=${encodeURIComponent(cat)}`}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              category === cat ? "border-ink bg-ink text-marble-50" : "border-ink/15 text-ink/70 hover:border-ink"
            )}
          >
            {cat}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="mt-16 rounded-sm border border-dashed border-ink/15 p-16 text-center">
          <p className="text-ink/60">
            No products found in this category yet. Please check back soon or browse all products.
          </p>
          <Link href="/products" className="btn-secondary mt-6 inline-flex">
            View All Products
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
