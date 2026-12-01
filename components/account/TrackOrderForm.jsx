"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { SearchX } from "lucide-react";
import { Field } from "@/components/checkout/AddressFields";
import OrderDetails from "@/components/account/OrderDetails";
import { trackOrder } from "@/lib/api/orders";

export default function TrackOrderForm() {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ id, contact }) => {
    try {
      const order = await trackOrder(id.trim().toUpperCase(), contact);
      setResult(order ? { order } : { notFound: id.trim().toUpperCase() });
    } catch {
      setResult({ notFound: id.trim().toUpperCase() });
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6">
        <Field id="track-id" label="Order ID" error={errors.id}>
          <input id="track-id" placeholder="e.g. ZSIMABC1234" className="field uppercase" aria-invalid={errors.id ? "true" : "false"} {...register("id", { required: "Enter your order ID." })} />
        </Field>
        <Field id="track-contact" label="Email or mobile number" error={errors.contact}>
          <input id="track-contact" className="field" aria-invalid={errors.contact ? "true" : "false"} {...register("contact", { required: "Enter the email or mobile number used at checkout." })} />
        </Field>
        <button type="submit" disabled={isSubmitting} className="btn btn-dark h-[46px]">
          Track order
        </button>
      </form>

      <div aria-live="polite">
        {result?.order && <OrderDetails order={result.order} />}
        {result?.notFound && (
          <div className="card flex gap-4 p-5">
            <SearchX className="size-6 shrink-0 text-muted" aria-hidden />
            <div>
              <p className="font-semibold">We couldn&apos;t find order {result.notFound}</p>
              <p className="mt-1 text-sm text-muted">
                Check the order ID in your confirmation email and use the same email or mobile number you entered at checkout. Still stuck? Contact our support team.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
