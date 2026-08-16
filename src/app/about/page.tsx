import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";
import { WhyChooseUs } from "@/components/site/why-choose-us";
import { CtaSection } from "@/components/site/cta-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rahim Marble Company — a Delhi-based marble dealer, manufacturer and supplier with decades of stone sourcing and craftsmanship experience.",
};

const STATS = [
  { label: "Years of Experience", value: "25+" },
  { label: "Marble Varieties", value: "40+" },
  { label: "Projects Delivered", value: "1200+" },
  { label: "Cities Served", value: "15+" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-ink">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1920&q=80"
            alt="Marble manufacturing facility"
            fill
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        </div>
        <div className="container-max relative px-6 py-32 sm:px-10 lg:px-16 lg:py-40">
          <p className="eyebrow text-brass-400">About Rahim Marble Company</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold text-marble-50 sm:text-5xl">
            Rooted in Rajasthan&apos;s stone tradition, built for modern projects.
          </h1>
        </div>
      </section>

      <section className="section-pad container-max grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <SectionHeading eyebrow="Our Journey" title="A family business, grown into a trusted supplier" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/70">
            <p>
              Rahim Marble Company was founded in Delhi with a simple goal: bring genuine,
              high-quality marble directly from the quarry to builders, architects and homeowners,
              without the markups and inconsistency of multi-layered trading.
            </p>
            <p>
              Over the years, we&apos;ve built direct relationships with quarries in Makrana and
              Rajsamand, established our own finishing and manufacturing unit in Delhi, and
              expanded into imported marble, onyx, granite and traditional hand-carved marble
              handicrafts.
            </p>
            <p>
              Today, our showroom serves as a one-stop destination — where clients can see, touch
              and compare stone before committing, backed by a team that manages everything from
              consultation to final site delivery.
            </p>
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <Image
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80"
            alt="Marble slabs stacked in showroom"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-marble-100/60 py-16">
        <div className="container-max grid grid-cols-2 gap-8 px-6 sm:px-10 lg:grid-cols-4 lg:px-16">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-brass-600">{s.value}</p>
              <p className="mt-2 text-sm text-ink/65">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <WhyChooseUs />
      <CtaSection />
    </>
  );
}
