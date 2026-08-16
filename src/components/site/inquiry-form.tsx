"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { inquirySchema, type InquiryInput } from "@/lib/validations";
import { Field, inputClass } from "@/components/ui/field";

export function InquiryForm() {
  const searchParams = useSearchParams();
  const presetProduct = searchParams.get("product") || "";
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { product: presetProduct },
  });

  const onSubmit = async (data: InquiryInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-sm border border-ink/10 bg-marble-100/50 p-12 text-center">
        <CheckCircle2 className="text-brass-600" size={40} />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">Thank you.</h3>
        <p className="mt-2 text-ink/65">Our team will contact you shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-6">
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
      <Field label="Full Name" htmlFor="name" error={errors.name?.message}>
        <input id="name" className={inputClass} {...register("name")} />
      </Field>
      <Field label="Phone Number" htmlFor="phone" error={errors.phone?.message}>
        <input id="phone" className={inputClass} {...register("phone")} />
      </Field>
      <Field label="Email Address" htmlFor="email" error={errors.email?.message}>
        <input id="email" type="email" className={inputClass} {...register("email")} />
      </Field>
      <Field label="Company" htmlFor="company" optional error={errors.company?.message}>
        <input id="company" className={inputClass} {...register("company")} />
      </Field>
      <Field label="Product" htmlFor="product" optional error={errors.product?.message}>
        <input id="product" className={inputClass} {...register("product")} />
      </Field>
      <Field label="Quantity" htmlFor="quantity" optional error={errors.quantity?.message}>
        <input id="quantity" className={inputClass} {...register("quantity")} />
      </Field>
      <Field label="Message" htmlFor="message" error={errors.message?.message} className="sm:col-span-2">
        <textarea id="message" rows={4} className={inputClass} {...register("message")} />
      </Field>

      {serverError && <p className="text-sm text-oxide sm:col-span-2">{serverError}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary sm:col-span-2">
        {isSubmitting && <Loader2 size={16} className="animate-spin" />}
        Submit Inquiry
      </button>
    </form>
  );
}
