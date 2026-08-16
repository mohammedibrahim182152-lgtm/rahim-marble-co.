"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Inbox,
  FileText,
  Images,
  Star,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/quotations", label: "Quotations", icon: FileText },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-ink/10 bg-ink text-marble-50 lg:flex">
        <div className="px-6 py-6">
          <span className="font-display text-lg font-semibold">Rahim Marble</span>
          <p className="eyebrow mt-1 text-[10px] text-brass-400">Admin Panel</p>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-marble-50/10 text-marble-50" : "text-marble-100/60 hover:bg-marble-50/5 hover:text-marble-50"
                )}
              >
                <Icon size={17} /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 pb-6">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium text-marble-100/60 transition-colors hover:bg-marble-50/5 hover:text-marble-50"
          >
            <LogOut size={17} /> Log Out
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex items-center justify-between border-b border-ink/10 bg-white px-6 py-4 lg:hidden">
          <span className="font-display font-semibold text-ink">Rahim Marble Admin</span>
          <button onClick={logout} className="text-sm font-medium text-ink/60">
            Log Out
          </button>
        </div>
        <main className="p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
