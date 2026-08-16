"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Field, inputClass } from "@/components/ui/field";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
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
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">Message sent.</h3>
        <p className="mt-2 text-ink/65">Thank you. Our team will contact you shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-6">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <Field label="Full Name" htmlFor="c-name" error={errors.name?.message}>
        <input id="c-name" className={inputClass} {...register("name")} />
      </Field>
      <Field label="Email Address" htmlFor="c-email" error={errors.email?.message}>
        <input id="c-email" type="email" className={inputClass} {...register("email")} />
      </Field>
      <Field label="Phone Number" htmlFor="c-phone" optional error={errors.phone?.message}>
        <input id="c-phone" className={inputClass} {...register("phone")} />
      </Field>
      <Field label="Message" htmlFor="c-message" error={errors.message?.message}>
        <textarea id="c-message" rows={5} className={inputClass} {...register("message")} />
      </Field>

      {serverError && <p className="text-sm text-oxide">{serverError}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary">
        {isSubmitting && <Loader2 size={16} className="animate-spin" />}
        Send Message
      </button>
    </form>
  );
}
