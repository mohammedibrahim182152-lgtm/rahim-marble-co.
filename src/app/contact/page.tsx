import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { ContactForm } from "@/components/site/contact-form";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Rahim Marble Company in Delhi — visit our showroom, call, WhatsApp or send a message.",
};

export default function ContactPage() {
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 12345 67890";
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@rahimmarble.com";
  const address =
    process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "Kirti Nagar Marble Market, New Delhi, Delhi 110015, India";
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "911234567890";
  const mapQuery = encodeURIComponent(address);

  return (
    <section className="section-pad container-max">
      <SectionHeading
        eyebrow="Contact"
        title="Visit Our Showroom or Reach Out"
        description="We're happy to help with product questions, bulk supply and project consultations."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-8">
          <div className="space-y-5">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 shrink-0 text-brass-600" size={20} />
              <div>
                <p className="font-medium text-ink">Showroom Address</p>
                <p className="text-sm text-ink/65">{address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-0.5 shrink-0 text-brass-600" size={20} />
              <div>
                <p className="font-medium text-ink">Phone</p>
                <p className="text-sm text-ink/65">{phone}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-0.5 shrink-0 text-brass-600" size={20} />
              <div>
                <p className="font-medium text-ink">Email</p>
                <p className="text-sm text-ink/65">{email}</p>
              </div>
            </div>
            <a
              href={whatsappLink(whatsappNumber, "Hello, I'd like to get in touch with Rahim Marble Company.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>

          <div className="aspect-video overflow-hidden rounded-sm border border-ink/10">
            <iframe
              title="Rahim Marble Company location"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Send Us a Message</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
