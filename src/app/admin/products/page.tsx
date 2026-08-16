import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { ProductsManager } from "@/components/admin/products-manager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-semibold text-ink">Products</h1>
      <p className="mt-1 text-sm text-ink/55">Manage your marble, stone and handicraft catalog.</p>
      <div className="mt-6">
        <ProductsManager
          products={products.map((p) => ({
            ...p,
            specifications: (p.specifications as Record<string, string> | null) || null,
          }))}
        />
      </div>
    </AdminShell>
  );
}
