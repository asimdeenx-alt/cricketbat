"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check } from "lucide-react";
import { Field } from "@/components/checkout/AddressFields";
import { sendContactMessage } from "@/lib/api/forms";
import { isBackendConnected } from "@/lib/api/client";
import { PATTERNS } from "@/lib/data/india";

const SUBJECTS = ["Help choosing a bat", "Order or delivery", "Returns and exchanges", "Bulk or academy order", "Something else"];

export default function ContactForm() {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { subject: SUBJECTS[0] } });

  const onSubmit = async (data) => {
    try {
      const res = await sendContactMessage(data);
      setStatus(res.via);
      if (res.via === "api") reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field id="c-name" label="Name" error={errors.name}>
        <input id="c-name" autoComplete="name" className="field" aria-invalid={errors.name ? "true" : "false"} {...register("name", { required: "Enter your name." })} />
      </Field>
      <Field id="c-email" label="Email" error={errors.email}>
        <input
          id="c-email"
          type="email"
          autoComplete="email"
          className="field"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", { required: "Enter your email.", pattern: { value: PATTERNS.email, message: "Enter a valid email address." } })}
        />
      </Field>
      <Field id="c-phone" label="Mobile number (optional)" error={errors.phone}>
        <input
          id="c-phone"
          type="tel"
          autoComplete="tel"
          className="field"
          aria-invalid={errors.phone ? "true" : "false"}
          {...register("phone", { validate: (v) => !v || PATTERNS.phone.test(v) || "Enter a valid 10-digit Indian mobile number." })}
        />
      </Field>
      <Field id="c-subject" label="Topic">
        <select id="c-subject" className="field" {...register("subject")}>
          {SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="c-message" label="Message" error={errors.message} className="sm:col-span-2">
        <textarea
          id="c-message"
          rows={5}
          className="field resize-y"
          aria-invalid={errors.message ? "true" : "false"}
          {...register("message", { required: "Write your message.", minLength: { value: 10, message: "Add a little more detail (10+ characters)." } })}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isBackendConnected ? "Send message" : "Send via email"}
        </button>
        <p aria-live="polite" className="text-sm">
          {status === "api" && (
            <span className="flex items-center gap-1.5 text-success">
              <Check className="size-4" aria-hidden /> Message sent. We reply within one business day.
            </span>
          )}
          {status === "email" && <span className="text-muted">Your email app should open with the message ready to send.</span>}
          {status === "error" && <span className="text-danger">We couldn&apos;t send your message. Try again, or email us directly.</span>}
        </p>
      </div>
    </form>
  );
}
