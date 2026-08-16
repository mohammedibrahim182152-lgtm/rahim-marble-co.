import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { TestimonialsManager } from "@/components/admin/testimonials-manager";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-semibold text-ink">Testimonials</h1>
      <p className="mt-1 text-sm text-ink/55">Manage client testimonials shown on the website.</p>
      <div className="mt-6">
        <TestimonialsManager testimonials={testimonials} />
      </div>
    </AdminShell>
  );
}
