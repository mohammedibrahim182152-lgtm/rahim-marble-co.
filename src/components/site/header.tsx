"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-marble-50/95 shadow-[0_1px_0_0_rgba(33,30,26,0.08)] backdrop-blur"
          : "bg-marble-50/70 backdrop-blur-sm"
      )}
    >
      <div className="container-max flex items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <Link href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Rahim Marble
          </span>
          <span className="eyebrow mt-1 text-[10px] sm:text-xs">Company</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-brass-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/quotation" className="btn-primary">
            Get a Quote
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-sm p-2 text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 top-[72px] z-40 origin-top overflow-hidden bg-marble-50 transition-all duration-300 ease-out lg:hidden",
          open ? "max-h-[520px] border-b border-ink/10 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-6 py-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-sm px-2 py-3 text-base font-medium text-ink/85 transition-colors hover:bg-marble-100 hover:text-brass-600"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/quotation" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
