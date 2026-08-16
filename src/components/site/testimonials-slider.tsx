"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { SectionHeading } from "./section-heading";

export type TestimonialItem = {
  id: string;
  name: string;
  role: string | null;
  content: string;
  rating: number;
};

export function TestimonialsSlider({ items }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;
  const current = items[index];

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + items.length) % items.length);
  };

  return (
    <section className="section-pad container-max">
      <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" align="center" className="mx-auto" />

      <div className="mx-auto mt-12 max-w-2xl text-center">
        <Quote className="mx-auto text-brass-500" size={32} />
        <p className="mt-6 font-display text-xl leading-relaxed text-ink sm:text-2xl">
          &ldquo;{current.content}&rdquo;
        </p>

        <div className="mt-6 flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className={i < current.rating ? "fill-brass-500 text-brass-500" : "text-ink/20"}
            />
          ))}
        </div>

        <p className="mt-4 text-sm font-semibold text-ink">{current.name}</p>
        {current.role && <p className="text-sm text-ink/55">{current.role}</p>}

        {items.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              className="rounded-full border border-ink/15 p-2 transition-colors hover:border-ink hover:bg-ink hover:text-marble-50"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-brass-500" : "w-1.5 bg-ink/20"
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next testimonial"
              onClick={() => go(1)}
              className="rounded-full border border-ink/15 p-2 transition-colors hover:border-ink hover:bg-ink hover:text-marble-50"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
