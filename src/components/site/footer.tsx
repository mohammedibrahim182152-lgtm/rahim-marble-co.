import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const EXPLORE_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
];

const ACTION_LINKS = [
  { href: "/inquiry", label: "Send an Inquiry" },
  { href: "/quotation", label: "Request a Quote" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 12345 67890";
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@rahimmarble.com";
  const address =
    process.env.NEXT_PUBLIC_CONTACT_ADDRESS ||
    "Kirti Nagar Marble Market, New Delhi, Delhi 110015, India";

  return (
    <footer className="bg-charcoal-deep text-marble-100">
      <div className="container-max grid gap-12 px-6 py-16 sm:px-10 lg:grid-cols-4 lg:px-16 lg:py-20">
        <div>
          <span className="font-display text-2xl font-semibold text-marble-50">Rahim Marble</span>
          <p className="mt-1 eyebrow text-brass-400">Company</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-marble-100/70">
            Premium marble, stone and handicraft — sourced, manufactured and supplied from Delhi
            to projects across India.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-marble-50">Explore</h3>
          <ul className="mt-4 space-y-3">
            {EXPLORE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-marble-100/70 transition-colors hover:text-brass-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-marble-50">Get Started</h3>
          <ul className="mt-4 space-y-3">
            {ACTION_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-marble-100/70 transition-colors hover:text-brass-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-marble-50">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-marble-100/70">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brass-400" />
              <span>{address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-brass-400" />
              <span>{phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-brass-400" />
              <span>{email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-marble-100/10">
        <div className="container-max flex flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-marble-100/50 sm:flex-row sm:px-10 lg:px-16">
          <p>&copy; {year} Rahim Marble Company. All rights reserved.</p>
          <p>Premium Marble &middot; Stone &middot; Handicraft &middot; Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
