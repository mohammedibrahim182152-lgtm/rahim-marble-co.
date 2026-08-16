import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { ProductCard, type ProductCardData } from "./product-card";

export function FeaturedProducts({ products }: { products: ProductCardData[] }) {
  if (products.length === 0) return null;

  return (
    <section className="section-pad container-max">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Our Collection"
          title="Featured Marble & Stone"
          description="A selection from our range of Indian, imported and handcrafted marble products."
        />
        <Link
          href="/products"
          className="hidden items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brass-600 sm:inline-flex"
        >
          View All Products <ArrowRight size={16} />
        </Link>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      <div className="mt-10 sm:hidden">
        <Link href="/products" className="btn-secondary w-full">
          View All Products
        </Link>
      </div>
    </section>
  );
}
