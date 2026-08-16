import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { InquiriesTable } from "@/components/admin/inquiries-table";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-semibold text-ink">Inquiries</h1>
      <p className="mt-1 text-sm text-ink/55">Product inquiries submitted through the website.</p>
      <InquiriesTable
        inquiries={inquiries.map((i) => ({ ...i, createdAt: i.createdAt.toISOString() }))}
      />
    </AdminShell>
  );
}
