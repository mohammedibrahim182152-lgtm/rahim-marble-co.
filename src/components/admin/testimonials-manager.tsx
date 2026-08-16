"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus, Trash2, Loader2, X, Star } from "lucide-react";
import { testimonialSchema } from "@/lib/validations";
import { Field, inputClass } from "@/components/ui/field";
import { z } from "zod";

type TestimonialFormInput = z.infer<typeof testimonialSchema>;

export type TestimonialRow = {
  id: string;
  name: string;
  role: string | null;
  content: string;
  rating: number;
  featured: boolean;
};

export function TestimonialsManager({ testimonials }: { testimonials: TestimonialRow[] }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TestimonialFormInput>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { rating: 5, featured: true },
  });

  const onSubmit = async (data: TestimonialFormInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Something went wrong.");
      }
      reset();
      setShowForm(false);
      router.refresh();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    router.refresh();
  };

  const toggleFeatured = async (t: TestimonialRow) => {
    await fetch(`/api/admin/testimonials/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !t.featured }),
    });
    router.refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink/55">{testimonials.length} testimonial{testimonials.length === 1 ? "" : "s"}</p>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus size={16} /> Add Testimonial
          </button>
        )}
      </div>

      {showForm && (
        <div className="mt-6 rounded-sm border border-ink/10 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Add Testimonial</h2>
            <button onClick={() => setShowForm(false)} aria-label="Close" className="text-ink/40 hover:text-ink">
              <X size={18} />
            </button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
            <Field label="Customer Name" htmlFor="t-name" error={errors.name?.message}>
              <input id="t-name" className={inputClass} {...register("name")} />
            </Field>
            <Field label="Company / Project" htmlFor="t-role" optional error={errors.role?.message}>
              <input id="t-role" className={inputClass} {...register("role")} />
            </Field>
            <Field label="Testimonial" htmlFor="t-content" error={errors.content?.message} className="sm:col-span-2">
              <textarea id="t-content" rows={3} className={inputClass} {...register("content")} />
            </Field>
            <Field label="Rating (1-5)" htmlFor="t-rating" error={errors.rating?.message}>
              <input id="t-rating" type="number" min={1} max={5} className={inputClass} {...register("rating")} />
            </Field>
            <Field label="Featured on Homepage" htmlFor="t-featured">
              <select id="t-featured" className={inputClass} {...register("featured", { setValueAs: (v) => v === "true" })}>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </Field>

            {serverError && <p className="text-sm text-oxide sm:col-span-2">{serverError}</p>}

            <div className="sm:col-span-2">
              <button type="submit" disabled={isSubmitting} className="btn-primary">
                {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                Add Testimonial
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-sm border border-ink/10 bg-white p-5">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className={i < t.rating ? "fill-brass-500 text-brass-500" : "text-ink/20"} />
              ))}
            </div>
            <p className="mt-3 line-clamp-3 text-sm text-ink/70">&ldquo;{t.content}&rdquo;</p>
            <p className="mt-3 text-sm font-semibold text-ink">{t.name}</p>
            {t.role && <p className="text-xs text-ink/50">{t.role}</p>}
            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={() => toggleFeatured(t)}
                className={`text-xs font-medium ${t.featured ? "text-brass-600" : "text-ink/40"}`}
              >
                {t.featured ? "Featured" : "Not Featured"}
              </button>
              <button onClick={() => remove(t.id)} aria-label="Delete testimonial" className="text-ink/40 hover:text-oxide">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
