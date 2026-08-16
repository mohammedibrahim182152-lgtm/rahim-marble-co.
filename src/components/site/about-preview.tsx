import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";

export function AboutPreview() {
  return (
    <section className="section-pad container-max grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80"
          alt="Rahim Marble Company showroom interior with polished marble flooring"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      <div>
        <SectionHeading
          eyebrow="Our Story"
          title="Three generations of marble craftsmanship, one trusted name."
        />
        <p className="mt-6 text-base leading-relaxed text-ink/70">
          Rahim Marble Company began as a small stone trading outfit in Delhi and has grown into a
          full-scale marble sourcing, manufacturing and supply business. We work directly with
          quarries across Rajasthan and trusted importers abroad, giving architects, builders and
          homeowners access to consistent, premium-grade marble at every scale of project.
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink/70">
          Today, our showroom and manufacturing unit in Delhi serve clients across North India,
          backed by a team that understands both the material and the craft.
        </p>
        <Link
          href="/about"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brass-600"
        >
          Discover Our Story <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
