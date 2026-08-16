"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { productSchema, PRODUCT_CATEGORIES, type ProductInput } from "@/lib/validations";
import { Field, inputClass } from "@/components/ui/field";

export type ProductFormValues = ProductInput & { id?: string };

export function ProductForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial?: Partial<ProductFormValues>;
  onSaved: () => void;
  onCancel?: () => void;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [imagesText, setImagesText] = useState((initial?.images || []).join("\n"));
  const [applicationsText, setApplicationsText] = useState((initial?.applications || []).join(", "));
  const [specsText, setSpecsText] = useState(
    initial?.specifications ? JSON.stringify(initial.specifications, null, 2) : ""
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initial?.name || "",
      slug: initial?.slug || "",
      category: initial?.category || PRODUCT_CATEGORIES[0],
      shortDesc: initial?.shortDesc || "",
      description: initial?.description || "",
      featured: initial?.featured || false,
      applications: initial?.applications || [],
      images: initial?.images || [],
    },
  });

  const onSubmit = async (data: ProductInput) => {
    setServerError(null);

    let specifications: Record<string, string> | undefined;
    if (specsText.trim()) {
      try {
        specifications = JSON.parse(specsText);
      } catch {
        setServerError("Specifications must be valid JSON, e.g. {\"finish\": \"Polished\"}.");
        return;
      }
    }

    const payload: ProductInput = {
      ...data,
      images: imagesText.split("\n").map((s) => s.trim()).filter(Boolean),
      applications: applicationsText.split(",").map((s) => s.trim()).filter(Boolean),
      specifications,
    };

    try {
      const url = initial?.id ? `/api/admin/products/${initial.id}` : "/api/admin/products";
      const method = initial?.id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Something went wrong.");
      }
      onSaved();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
      <Field label="Product Name" htmlFor="p-name" error={errors.name?.message}>
        <input id="p-name" className={inputClass} {...register("name")} />
      </Field>
      <Field label="Slug" htmlFor="p-slug" error={errors.slug?.message}>
        <input id="p-slug" className={inputClass} {...register("slug")} placeholder="e.g. makrana-white-marble" />
      </Field>
      <Field label="Category" htmlFor="p-category" error={errors.category?.message}>
        <select id="p-category" className={inputClass} {...register("category")}>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field label="Featured" htmlFor="p-featured">
        <select id="p-featured" className={inputClass} {...register("featured", { setValueAs: (v) => v === "true" })}>
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select>
      </Field>
      <Field label="Short Description" htmlFor="p-shortDesc" error={errors.shortDesc?.message} className="sm:col-span-2">
        <input id="p-shortDesc" className={inputClass} {...register("shortDesc")} />
      </Field>
      <Field label="Full Description" htmlFor="p-description" error={errors.description?.message} className="sm:col-span-2">
        <textarea id="p-description" rows={4} className={inputClass} {...register("description")} />
      </Field>
      <Field label="Image URLs (one per line)" htmlFor="p-images" className="sm:col-span-2">
        <textarea
          id="p-images"
          rows={3}
          className={inputClass}
          value={imagesText}
          onChange={(e) => setImagesText(e.target.value)}
          placeholder="https://..."
        />
      </Field>
      <Field label="Applications (comma-separated)" htmlFor="p-applications" className="sm:col-span-2">
        <input
          id="p-applications"
          className={inputClass}
          value={applicationsText}
          onChange={(e) => setApplicationsText(e.target.value)}
          placeholder="Flooring, Wall Cladding, Staircases"
        />
      </Field>
      <Field label="Specifications (JSON)" htmlFor="p-specs" optional className="sm:col-span-2">
        <textarea
          id="p-specs"
          rows={3}
          className={inputClass}
          value={specsText}
          onChange={(e) => setSpecsText(e.target.value)}
          placeholder='{"finish": "Polished", "thickness": "18mm"}'
        />
      </Field>

      {serverError && <p className="text-sm text-oxide sm:col-span-2">{serverError}</p>}

      <div className="flex gap-3 sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting && <Loader2 size={16} className="animate-spin" />}
          {initial?.id ? "Save Changes" : "Add Product"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
