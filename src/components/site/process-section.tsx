import { SectionHeading } from "./section-heading";

const STEPS = [
  { n: "01", title: "Select", desc: "Browse our marble, granite and onyx collection in-showroom or online." },
  { n: "02", title: "Consult", desc: "Our team advises on the right stone for your space, budget and finish." },
  { n: "03", title: "Customize", desc: "Choose cutting, polishing and hand-carved detailing to spec." },
  { n: "04", title: "Manufacture", desc: "Slabs are cut, finished and quality-checked at our Delhi facility." },
  { n: "05", title: "Deliver", desc: "Packed and delivered on schedule to your site, anywhere in India." },
];

export function ProcessSection() {
  return (
    <section className="bg-ink section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="How It Works"
          title="From Quarry to Your Space"
          light
          align="center"
          className="mx-auto"
        />

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-marble-50/15 lg:block" />
          {STEPS.map((step) => (
            <div key={step.n} className="relative">
              <span className="font-display text-3xl font-semibold text-brass-400">{step.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-marble-50">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-marble-100/65">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
