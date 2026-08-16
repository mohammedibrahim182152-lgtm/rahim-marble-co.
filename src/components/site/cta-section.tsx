import Link from "next/link";

export function CtaSection() {
  return (
    <section className="bg-brass-500 section-pad">
      <div className="container-max flex flex-col items-center gap-8 text-center">
        <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Looking for the perfect marble for your project?
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/quotation" className="btn-primary bg-ink hover:bg-charcoal-deep">
            Request a Quote
          </Link>
          <Link href="/contact" className="btn-secondary border-ink/40 text-ink hover:bg-ink hover:text-marble-50">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
