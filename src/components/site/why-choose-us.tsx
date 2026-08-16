import { Gem, Layers, Truck, Users, Wrench, Award } from "lucide-react";
import { SectionHeading } from "./section-heading";

const REASONS = [
  { icon: Gem, title: "Premium Quality", desc: "Every slab is inspected for grain, tone and finish before it leaves our facility." },
  { icon: Layers, title: "Wide Marble Collection", desc: "Makrana, Indian, imported, onyx and granite — an extensive range under one roof." },
  { icon: Truck, title: "Reliable Supply", desc: "Consistent stock and on-schedule delivery for projects of any scale." },
  { icon: Users, title: "Expert Guidance", desc: "Our team helps you match the right stone to your design and budget." },
  { icon: Wrench, title: "Custom Solutions", desc: "Custom cutting, finishing and hand-carved work tailored to your project." },
  { icon: Award, title: "Professional Service", desc: "From first inquiry to final delivery, a dedicated point of contact throughout." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-marble-100/60 section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Why Rahim Marble"
          title="Built on quality, trusted for delivery"
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-marble-50 p-8">
              <Icon size={28} className="text-brass-600" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
