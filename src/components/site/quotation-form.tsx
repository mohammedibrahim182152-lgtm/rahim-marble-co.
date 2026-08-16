"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { quotationSchema, type QuotationInput } from "@/lib/validations";
import { Field, inputClass } from "@/components/ui/field";

const PROJECT_TYPES = ["Residential", "Commercial", "Institutional", "Renovation", "Other"];

export function QuotationForm() {
  const searchParams = useSearchParams();
  const presetProduct = searchParams.get("product") || "";
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuotationInput>({
    resolver: zodResolver(quotationSchema),
    defaultValues: { product: presetProduct },
  });

  const onSubmit = async (data: QuotationInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/quotations", {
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
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">Quote request received.</h3>
        <p className="mt-2 text-ink/65">Our team will get back to you with pricing shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-6">
          Request Another Quote
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
      <Field label="Full Name" htmlFor="q-name" error={errors.name?.message}>
        <input id="q-name" className={inputClass} {...register("name")} />
      </Field>
      <Field label="Phone Number" htmlFor="q-phone" error={errors.phone?.message}>
        <input id="q-phone" className={inputClass} {...register("phone")} />
      </Field>
      <Field label="Email Address" htmlFor="q-email" error={errors.email?.message}>
        <input id="q-email" type="email" className={inputClass} {...register("email")} />
      </Field>
      <Field label="Product" htmlFor="q-product" optional error={errors.product?.message}>
        <input id="q-product" className={inputClass} {...register("product")} />
      </Field>
      <Field label="Quantity" htmlFor="q-quantity" optional error={errors.quantity?.message}>
        <input id="q-quantity" className={inputClass} {...register("quantity")} />
      </Field>
      <Field label="Project Type" htmlFor="q-projectType" optional error={errors.projectType?.message}>
        <select id="q-projectType" className={inputClass} {...register("projectType")} defaultValue="">
          <option value="" disabled>Select project type</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="Project Location" htmlFor="q-location" optional error={errors.location?.message} className="sm:col-span-2">
        <input id="q-location" className={inputClass} {...register("location")} />
      </Field>
      <Field label="Message" htmlFor="q-message" optional error={errors.message?.message} className="sm:col-span-2">
        <textarea id="q-message" rows={4} className={inputClass} {...register("message")} />
      </Field>

      {serverError && <p className="text-sm text-oxide sm:col-span-2">{serverError}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary sm:col-span-2">
        {isSubmitting && <Loader2 size={16} className="animate-spin" />}
        Request Quote
      </button>
    </form>
  );
}
