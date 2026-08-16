import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { GalleryManager } from "@/components/admin/gallery-manager";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const images = await prisma.galleryImage.findMany({ orderBy: { order: "asc" } });

  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-semibold text-ink">Gallery</h1>
      <p className="mt-1 text-sm text-ink/55">Manage the images shown in your public gallery.</p>
      <div className="mt-6">
        <GalleryManager images={images} />
      </div>
    </AdminShell>
  );
}
