"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type QuotationRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  product: string | null;
  quantity: string | null;
  projectType: string | null;
  location: string | null;
  message: string | null;
  status: "NEW" | "CONTACTED" | "QUOTED" | "CLOSED";
  notes: string | null;
  createdAt: string;
};

const STATUS_OPTIONS: QuotationRow["status"][] = ["NEW", "CONTACTED", "QUOTED", "CLOSED"];

const STATUS_STYLES: Record<QuotationRow["status"], string> = {
  NEW: "bg-brass-500/15 text-brass-700",
  CONTACTED: "bg-blue-500/10 text-blue-700",
  QUOTED: "bg-emerald-500/10 text-emerald-700",
  CLOSED: "bg-ink/10 text-ink/60",
};

export function QuotationsTable({ quotations }: { quotations: QuotationRow[] }) {
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const updateStatus = async (id: string, status: QuotationRow["status"]) => {
    setSavingId(id);
    await fetch(`/api/admin/quotations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, notes: notesDraft[id] }),
    });
    setSavingId(null);
    router.refresh();
  };

  const saveNotes = async (id: string, status: QuotationRow["status"]) => {
    setSavingId(id);
    await fetch(`/api/admin/quotations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, notes: notesDraft[id] ?? "" }),
    });
    setSavingId(null);
    router.refresh();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this quotation request?")) return;
    await fetch(`/api/admin/quotations/${id}`, { method: "DELETE" });
    router.refresh();
  };

  if (quotations.length === 0) {
    return <p className="mt-10 text-sm text-ink/55">No quotation requests yet.</p>;
  }

  return (
    <div className="mt-8 space-y-3">
      {quotations.map((q) => {
        const expanded = expandedId === q.id;
        return (
          <div key={q.id} className="rounded-sm border border-ink/10 bg-white">
            <button
              onClick={() => setExpandedId(expanded ? null : q.id)}
              className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left"
            >
              <div>
                <p className="font-medium text-ink">{q.name}</p>
                <p className="text-xs text-ink/50">
                  {q.product || "General inquiry"} &middot; {new Date(q.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", STATUS_STYLES[q.status])}>
                {q.status}
              </span>
            </button>

            {expanded && (
              <div className="border-t border-ink/10 px-5 py-4">
                <div className="grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
                  <p><span className="text-ink/45">Phone:</span> {q.phone}</p>
                  <p><span className="text-ink/45">Email:</span> {q.email}</p>
                  <p><span className="text-ink/45">Quantity:</span> {q.quantity || "—"}</p>
                  <p><span className="text-ink/45">Project Type:</span> {q.projectType || "—"}</p>
                  <p className="sm:col-span-2"><span className="text-ink/45">Location:</span> {q.location || "—"}</p>
                  {q.message && (
                    <p className="sm:col-span-2"><span className="text-ink/45">Message:</span> {q.message}</p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-ink/50">Status:</span>
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(q.id, s)}
                      disabled={savingId === q.id}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                        q.status === s ? "border-ink bg-ink text-marble-50" : "border-ink/15 text-ink/60 hover:border-ink"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  <label className="text-xs font-medium text-ink/50">Internal Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={q.notes || ""}
                    onChange={(e) => setNotesDraft((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    className="mt-1 w-full rounded-sm border border-ink/15 px-3 py-2 text-sm focus:border-brass-500 focus:outline-none focus:ring-1 focus:ring-brass-500"
                  />
                  <div className="mt-2 flex justify-between">
                    <button
                      onClick={() => saveNotes(q.id, q.status)}
                      disabled={savingId === q.id}
                      className="btn-secondary px-4 py-1.5 text-xs"
                    >
                      Save Notes
                    </button>
                    <button
                      onClick={() => remove(q.id)}
                      className="flex items-center gap-1.5 text-xs font-medium text-oxide"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
