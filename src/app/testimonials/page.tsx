import type { Metadata } from "next";
import { Star, Quote } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaSection } from "@/components/site/cta-section";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: "Read what architects, builders and homeowners say about working with Rahim Marble Company.",
};

export const revalidate = 3600;

export default async function TestimonialsPage() {
  let testimonials: Awaited<ReturnType<typeof prisma.testimonial.findMany>> = [];
  try {
    testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    testimonials = [];
  }

  return (
    <>
      <section className="section-pad container-max">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Architects, Builders & Homeowners"
          align="center"
          className="mx-auto"
        />

        {testimonials.length === 0 ? (
          <p className="mt-16 text-center text-ink/55">Client testimonials will appear here soon.</p>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="flex flex-col rounded-sm border border-ink/10 bg-white p-7">
                <Quote size={22} className="text-brass-500" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">&ldquo;{t.content}&rdquo;</p>
                <div className="mt-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < t.rating ? "fill-brass-500 text-brass-500" : "text-ink/20"} />
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold text-ink">{t.name}</p>
                {t.role && <p className="text-xs text-ink/55">{t.role}</p>}
              </div>
            ))}
          </div>
        )}
      </section>
      <CtaSection />
    </>
  );
}
