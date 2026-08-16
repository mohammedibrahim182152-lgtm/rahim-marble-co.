import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/site/section-heading";
import { QuotationForm } from "@/components/site/quotation-form";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a marble or stone supply quote from Rahim Marble Company for your project.",
};

export default function QuotationPage() {
  return (
    <section className="section-pad container-max max-w-3xl">
      <SectionHeading
        eyebrow="Get a Quote"
        title="Request a Project Quote"
        description="Tell us about your project and we'll send you a tailored quotation for the marble or stone you need."
      />
      <div className="mt-10">
        <Suspense fallback={null}>
          <QuotationForm />
        </Suspense>
      </div>
    </section>
  );
}
