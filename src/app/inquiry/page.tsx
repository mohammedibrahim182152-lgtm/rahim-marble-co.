import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/site/section-heading";
import { InquiryForm } from "@/components/site/inquiry-form";

export const metadata: Metadata = {
  title: "Send an Inquiry",
  description: "Send a product inquiry to Rahim Marble Company and our team will get back to you shortly.",
};

export default function InquiryPage() {
  return (
    <section className="section-pad container-max max-w-3xl">
      <SectionHeading
        eyebrow="Inquiry"
        title="Tell Us What You're Looking For"
        description="Share a few details about the marble or stone you need, and our team will follow up with availability and pricing."
      />
      <div className="mt-10">
        <Suspense fallback={null}>
          <InquiryForm />
        </Suspense>
      </div>
    </section>
  );
}
