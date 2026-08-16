import { Package, Inbox, FileText, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

async function getStats() {
  const [totalProducts, totalInquiries, newInquiries, totalQuotations, pendingQuotations] = await Promise.all([
    prisma.product.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({
      where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
    }),
    prisma.quotation.count(),
    prisma.quotation.count({ where: { status: "NEW" } }),
  ]);
  return { totalProducts, totalInquiries, newInquiries, totalQuotations, pendingQuotations };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package },
    { label: "Total Inquiries", value: stats.totalInquiries, icon: Inbox },
    { label: "New Inquiries (7d)", value: stats.newInquiries, icon: Clock },
    { label: "Total Quotations", value: stats.totalQuotations, icon: FileText },
    { label: "Pending Quotations", value: stats.pendingQuotations, icon: Clock },
  ];

  return (
    <AdminShell>
      <h1 className="font-display text-2xl font-semibold text-ink">Dashboard</h1>
      <p className="mt-1 text-sm text-ink/55">Overview of your site&apos;s activity.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-sm border border-ink/10 bg-white p-6">
            <Icon size={20} className="text-brass-600" />
            <p className="mt-4 font-display text-3xl font-semibold text-ink">{value}</p>
            <p className="mt-1 text-sm text-ink/55">{label}</p>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
