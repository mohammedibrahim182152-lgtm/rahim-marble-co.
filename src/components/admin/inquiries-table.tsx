"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";

export type InquiryRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string | null;
  product: string | null;
  quantity: string | null;
  message: string;
  createdAt: string;
};

export function InquiriesTable({ inquiries }: { inquiries: InquiryRow[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const remove = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    setDeletingId(id);
    await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    setDeletingId(null);
    router.refresh();
  };

  if (inquiries.length === 0) {
    return <p className="mt-10 text-sm text-ink/55">No inquiries yet.</p>;
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-sm border border-ink/10 bg-white">
      <table className="w-full min-w-[720px] text-sm">
        <thead className="border-b border-ink/10 bg-marble-100/60 text-left text-xs uppercase tracking-wide text-ink/50">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Message</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/10">
          {inquiries.map((inq) => (
            <tr key={inq.id}>
              <td className="px-4 py-3">
                <p className="font-medium text-ink">{inq.name}</p>
                {inq.company && <p className="text-xs text-ink/50">{inq.company}</p>}
              </td>
              <td className="px-4 py-3 text-ink/70">
                <p>{inq.phone}</p>
                <p className="text-xs text-ink/50">{inq.email}</p>
              </td>
              <td className="px-4 py-3 text-ink/70">
                {inq.product || "—"} {inq.quantity && `(${inq.quantity})`}
              </td>
              <td className="max-w-xs px-4 py-3 text-ink/70">
                <p className="line-clamp-2">{inq.message}</p>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-ink/50">
                {new Date(inq.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => remove(inq.id)}
                  disabled={deletingId === inq.id}
                  aria-label="Delete inquiry"
                  className="text-ink/40 transition-colors hover:text-oxide"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
