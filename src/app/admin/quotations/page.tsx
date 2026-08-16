import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";
import { QuotationsTable } from "@/components/admin/quotations-table";

export const dynamic = "force-dynamic";

export default async function AdminQuotationsPage() {
  const quotations = await prisma.quotation.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-semibold text-ink">Quotations</h1>
      <p className="mt-1 text-sm text-ink/55">Quotation requests submitted through the website.</p>
      <QuotationsTable
        quotations={quotations.map((q) => ({ ...q, createdAt: q.createdAt.toISOString() }))}
      />
    </AdminShell>
  );
}
