"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Loader2, X } from "lucide-react";
import { galleryImageSchema, GALLERY_CATEGORIES } from "@/lib/validations";
import { Field, inputClass } from "@/components/ui/field";
import { z } from "zod";

type GalleryFormInput = z.infer<typeof galleryImageSchema>;

export type GalleryRow = {
  id: string;
  title: string;
  category: string;
  url: string;
  order: number;
};

export function GalleryManager({ images }: { images: GalleryRow[] }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GalleryFormInput>({
    resolver: zodResolver(galleryImageSchema),
    defaultValues: { category: GALLERY_CATEGORIES[0], order: images.length },
  });

  const onSubmit = async (data: GalleryFormInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/admin/gallery", {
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
    if (!confirm("Delete this image?")) return;
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink/55">{images.length} image{images.length === 1 ? "" : "s"}</p>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus size={16} /> Add Image
          </button>
        )}
      </div>

      {showForm && (
        <div className="mt-6 rounded-sm border border-ink/10 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Add Gallery Image</h2>
            <button onClick={() => setShowForm(false)} aria-label="Close" className="text-ink/40 hover:text-ink">
              <X size={18} />
            </button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
            <Field label="Title" htmlFor="g-title" error={errors.title?.message}>
              <input id="g-title" className={inputClass} {...register("title")} />
            </Field>
            <Field label="Category" htmlFor="g-category" error={errors.category?.message}>
              <select id="g-category" className={inputClass} {...register("category")}>
                {GALLERY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Image URL" htmlFor="g-url" error={errors.url?.message} className="sm:col-span-2">
              <input id="g-url" className={inputClass} {...register("url")} placeholder="https://..." />
            </Field>
            <Field label="Order" htmlFor="g-order" error={errors.order?.message}>
              <input id="g-order" type="number" className={inputClass} {...register("order")} />
            </Field>

            {serverError && <p className="text-sm text-oxide sm:col-span-2">{serverError}</p>}

            <div className="sm:col-span-2">
              <button type="submit" disabled={isSubmitting} className="btn-primary">
                {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                Add Image
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img) => (
          <div key={img.id} className="group relative aspect-square overflow-hidden rounded-sm border border-ink/10">
            <Image src={img.url} alt={img.title} fill className="object-cover" sizes="200px" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <p className="truncate text-xs font-medium text-marble-50">{img.title}</p>
              <p className="truncate text-[10px] text-marble-100/70">{img.category}</p>
              <button
                onClick={() => remove(img.id)}
                aria-label="Delete image"
                className="mt-2 inline-flex w-fit items-center gap-1 text-xs text-marble-50 hover:text-oxide"
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
