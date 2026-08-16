"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { ProductForm, type ProductFormValues } from "./product-form";

export type ProductRow = {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDesc: string;
  description: string;
  images: string[];
  applications: string[];
  featured: boolean;
  specifications: Record<string, string> | null;
};

export function ProductsManager({ products }: { products: ProductRow[] }) {
  const router = useRouter();
  const [mode, setMode] = useState<"idle" | "create" | "edit">("idle");
  const [editing, setEditing] = useState<ProductFormValues | null>(null);

  const close = () => {
    setMode("idle");
    setEditing(null);
  };

  const saved = () => {
    close();
    router.refresh();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink/55">{products.length} product{products.length === 1 ? "" : "s"}</p>
        {mode === "idle" && (
          <button onClick={() => setMode("create")} className="btn-primary">
            <Plus size={16} /> Add Product
          </button>
        )}
      </div>

      {mode !== "idle" && (
        <div className="mt-6 rounded-sm border border-ink/10 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">
              {mode === "edit" ? "Edit Product" : "Add Product"}
            </h2>
            <button onClick={close} aria-label="Close form" className="text-ink/40 hover:text-ink">
              <X size={18} />
            </button>
          </div>
          <ProductForm initial={editing || undefined} onSaved={saved} onCancel={close} />
        </div>
      )}

      <div className="mt-8 grid gap-4">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-sm border border-ink/10 bg-white p-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm bg-marble-100">
              {p.images[0] && (
                <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="64px" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink">
                {p.name} {p.featured && <span className="ml-2 rounded-full bg-brass-500/15 px-2 py-0.5 text-xs text-brass-700">Featured</span>}
              </p>
              <p className="truncate text-xs text-ink/50">{p.category} &middot; /{p.slug}</p>
            </div>
            <button
              onClick={() => {
                setEditing({
                  id: p.id,
                  name: p.name,
                  slug: p.slug,
                  category: p.category,
                  shortDesc: p.shortDesc,
                  description: p.description,
                  images: p.images,
                  applications: p.applications,
                  featured: p.featured,
                  specifications: p.specifications || undefined,
                });
                setMode("edit");
              }}
              aria-label="Edit product"
              className="text-ink/40 hover:text-brass-600"
            >
              <Pencil size={16} />
            </button>
            <button onClick={() => remove(p.id)} aria-label="Delete product" className="text-ink/40 hover:text-oxide">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
