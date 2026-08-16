import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ProductCardData = {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  images: string[];
};

export function ProductCard({ product }: { product: ProductCardData }) {
  const image = product.images[0] || "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80";

  return (
    <div className="group flex flex-col overflow-hidden rounded-sm border border-ink/10 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/5">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{product.category}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{product.shortDesc}</p>
        <div className="mt-5 flex items-center gap-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-brass-600"
          >
            View Details <ArrowRight size={14} />
          </Link>
          <Link
            href={`/quotation?product=${encodeURIComponent(product.name)}`}
            className="text-sm font-semibold text-brass-600 hover:text-brass-700"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
