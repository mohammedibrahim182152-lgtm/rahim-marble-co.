import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, ArrowRight, Check } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { whatsappLink } from "@/lib/utils";
import { ProductCard } from "@/components/site/product-card";

export const revalidate = 3600;

async function getProduct(slug: string) {
  try {
    return await prisma.product.findUnique({ where: { slug } });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.shortDesc,
    openGraph: {
      title: `${product.name} | Rahim Marble Company`,
      description: product.shortDesc,
      images: product.images[0] ? [product.images[0]] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  let related: Awaited<ReturnType<typeof prisma.product.findMany>> = [];
  try {
    related = await prisma.product.findMany({
      where: { category: product.category, NOT: { id: product.id } },
      take: 3,
    });
  } catch {
    related = [];
  }

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "911234567890";
  const specs = (product.specifications as Record<string, string> | null) || {};

  return (
    <>
      <section className="section-pad container-max">
        <nav className="mb-8 text-sm text-ink/50">
          <Link href="/products" className="hover:text-brass-600">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-ink/70">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-marble-100">
              <Image
                src={product.images[0] || "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80"}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.images.slice(1, 4).map((img, i) => (
                  <div key={i} className="relative aspect-square overflow-hidden rounded-sm bg-marble-100">
                    <Image src={img} alt={`${product.name} ${i + 2}`} fill className="object-cover" sizes="200px" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-ink/70">{product.description}</p>

            {Object.keys(specs).length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">Specifications</h2>
                <dl className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-2 gap-4 py-3 text-sm">
                      <dt className="capitalize text-ink/55">{key.replace(/([A-Z])/g, " $1")}</dt>
                      <dd className="text-ink/85">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {product.applications.length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">Applications</h2>
                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2 text-sm text-ink/70">
                      <Check size={14} className="text-brass-600" /> {app}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/quotation?product=${encodeURIComponent(product.name)}`} className="btn-primary">
                Request Quote <ArrowRight size={16} />
              </Link>
              <a
                href={whatsappLink(whatsappNumber, `Hi, I'm interested in ${product.name}. Could you share more details?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle size={16} /> WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-marble-100/60 section-pad">
          <div className="container-max">
            <h2 className="font-display text-2xl font-semibold text-ink">More in {product.category}</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
