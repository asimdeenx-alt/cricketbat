"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check } from "lucide-react";
import { subscribeNewsletter } from "@/lib/api/forms";

export default function NewsletterSection() {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ email }) => {
    try {
      const { delivered } = await subscribeNewsletter(email);
      setResult(delivered ? "ok" : "local");
      reset();
    } catch {
      setResult("error");
    }
  };

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white">Get offers and new arrivals</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/60">New bat drops, restocks and members-only coupons. No spam.</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <div className="flex gap-2">
          <input
            id="newsletter-email"
            type="email"
            placeholder="Your email address"
            aria-invalid={errors.email ? "true" : "false"}
            className="h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3.5 text-[15px] text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
            {...register("email", {
              required: "Enter your email address.",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." },
            })}
          />
          <button type="submit" disabled={isSubmitting} className="btn btn-primary h-11 py-0">
            Subscribe
          </button>
        </div>
        {errors.email && <p className="mt-1.5 text-sm text-[#ffb86b]">{errors.email.message}</p>}
        {result === "ok" && (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80">
            <Check className="size-4 text-brand" aria-hidden /> You&apos;re subscribed.
          </p>
        )}
        {result === "local" && (
          <p className="mt-2 text-sm text-white/60">Signups go live once the newsletter service is connected. Your email wasn&apos;t sent anywhere.</p>
        )}
        {result === "error" && <p className="mt-2 text-sm text-[#ffb86b]">We couldn&apos;t subscribe you right now. Try again in a moment.</p>}
      </form>
    </div>
  );
}
