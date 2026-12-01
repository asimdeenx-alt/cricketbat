"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Lock, ShoppingCart, Smartphone, CreditCard, Landmark, Banknote, ShieldCheck } from "lucide-react";
import AddressFields, { Field } from "@/components/checkout/AddressFields";
import CheckoutStepper from "@/components/checkout/CheckoutStepper";
import CouponField from "@/components/cart/CouponField";
import PriceSummary from "@/components/cart/PriceSummary";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import BackendNotice from "@/components/ui/BackendNotice";
import PanelSkeleton from "@/components/ui/PanelSkeleton";
import { useHydrated } from "@/lib/store/useHydrated";
import { useCart, cartActions } from "@/lib/store/cart";
import { useSession } from "@/lib/api/auth";
import { createOrder } from "@/lib/api/orders";
import { getProductCover } from "@/lib/data/images";
import { PATTERNS } from "@/lib/data/india";
import { formatPrice, cn } from "@/lib/format";

const STEPS = [
  { key: "contact", label: "Contact", hint: "Your details", title: "Contact details" },
  { key: "address", label: "Address", hint: "Delivery", title: "Delivery address" },
  { key: "payment", label: "Payment", hint: "Pay & place order", title: "Payment method" },
];

const PAYMENT_METHODS = [
  { value: "upi", label: "UPI", note: "Google Pay, PhonePe, Paytm and other UPI apps", icon: Smartphone },
  { value: "card", label: "Credit / Debit Card", note: "Visa, Mastercard, RuPay", icon: CreditCard },
  { value: "netbanking", label: "Net Banking", note: "All major Indian banks", icon: Landmark },
  { value: "cod", label: "Cash on Delivery", note: "Pay when your order arrives", icon: Banknote },
];

export default function CheckoutForm() {
  const router = useRouter();
  const user = useSession();
  const { lines, totals, count, couponCode } = useCart();
  const [step, setStep] = useState(0);
  const [submitError, setSubmitError] = useState(null);
  const topRef = useRef(null);
  const headingRef = useRef(null);
  const firstRender = useRef(true);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      customer: { name: user?.name || "", email: user?.email || "", phone: user?.phone || "" },
      billingSame: true,
      payment: "upi",
    },
  });
  const billingSame = useWatch({ control, name: "billingSame" });
  const payment = useWatch({ control, name: "payment" });
  const hydrated = useHydrated();

  // Prefill contact details once the saved session is read from the browser.
  useEffect(() => {
    if (!user) return;
    for (const key of ["name", "email", "phone"]) {
      if (!getValues(`customer.${key}`) && user[key]) setValue(`customer.${key}`, user[key]);
    }
  }, [user, getValues, setValue]);

  // On step change: bring the stepper into view and move focus to the new step's heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const top = topRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 68) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  if (!hydrated) return <PanelSkeleton rows={4} />;

  if (!user) {
    return (
      <div className="card mx-auto flex max-w-lg flex-col items-center px-6 py-14 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-brand-tint text-brand-dark">
          <Lock className="size-6" aria-hidden />
        </span>
        <h2 className="mt-4 text-xl font-semibold">Log in to check out</h2>
        <p className="mt-1 max-w-sm text-muted">Log in or create an account to place your order and track it later.</p>
        <Link href="/login?next=/checkout" className="btn btn-primary mt-6">
          Log in or create account
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="card mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
        <ShoppingCart className="size-10 text-muted" aria-hidden />
        <h2 className="mt-4 text-xl font-semibold">Your cart is empty</h2>
        <p className="mt-1 text-muted">Add products to your cart before checking out.</p>
        <Link href="/shop" className="btn btn-primary mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  const isLast = step === STEPS.length - 1;

  // react-hook-form validates only the fields on the current step, so the
  // same submit handler either advances to the next step or places the order.
  const onSubmit = async (data) => {
    if (!isLast) {
      setStep((s) => s + 1);
      return;
    }
    setSubmitError(null);
    try {
      const order = await createOrder({
        customer: data.customer,
        shipping: data.shipping,
        billing: data.billingSame ? data.shipping : data.billing,
        paymentMethod: data.payment,
        items: lines.map((l) => ({ slug: l.slug, name: l.product.name, options: l.options, qty: l.qty, price: l.product.price, mrp: l.product.mrp })),
        coupon: totals.coupon?.ok ? totals.coupon.coupon.code : null,
        totals: {
          subtotal: totals.subtotal,
          productSavings: totals.productSavings,
          couponDiscount: totals.couponDiscount,
          shipping: totals.shipping,
          total: totals.total,
        },
      });
      cartActions.clear();
      router.push(`/checkout/confirmation?order=${encodeURIComponent(order.id)}`);
    } catch (err) {
      setSubmitError(err.message || "We couldn't place your order. Check your details and try again.");
    }
  };

  const c = errors.customer || {};

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-10">
      <div ref={topRef} className="min-w-0 space-y-4">
        <CheckoutStepper steps={STEPS} current={step} onSelect={setStep} />

        {/* No overflow-hidden here: it would stop the action bar below from sticking. */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="card">
          <div className="overflow-x-clip">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
              className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5"
            >
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-bold leading-tight outline-none">
                <span className="sr-only">
                  Step {step + 1} of {STEPS.length}:{" "}
                </span>
                {STEPS[step].title}
              </h2>

              <div className="mt-4">
                {step === 0 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="name" label="Full name" error={c.name} className="sm:col-span-2">
                        <input id="name" className="field" autoComplete="name" aria-invalid={c.name ? "true" : "false"} {...register("customer.name", { required: "Enter your full name." })} />
                      </Field>
                      <Field id="email" label="Email" error={c.email}>
                        <input
                          id="email"
                          type="email"
                          className="field"
                          autoComplete="email"
                          aria-invalid={c.email ? "true" : "false"}
                          {...register("customer.email", { required: "Enter your email.", pattern: { value: PATTERNS.email, message: "Enter a valid email address." } })}
                        />
                      </Field>
                      <Field id="phone" label="Mobile number" error={c.phone}>
                        <input
                          id="phone"
                          type="tel"
                          className="field"
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          aria-invalid={c.phone ? "true" : "false"}
                          {...register("customer.phone", {
                            required: "Enter your mobile number.",
                            pattern: { value: PATTERNS.phone, message: "Enter a valid 10-digit Indian mobile number." },
                          })}
                        />
                      </Field>
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <AddressFields prefix="shipping" register={register} errors={errors} />
                    <div className="mt-6 border-t border-line pt-5">
                      <label className="flex cursor-pointer items-center gap-2.5 text-[15px] font-medium">
                        <input type="checkbox" className="size-4.5 accent-navy" {...register("billingSame")} />
                        Billing address is the same as delivery address
                      </label>
                      {!billingSame && (
                        <div className="mt-5">
                          <h3 className="mb-4 text-[15px] font-semibold">Billing address</h3>
                          <AddressFields prefix="billing" register={register} errors={errors} />
                        </div>
                      )}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <fieldset>
                    <legend className="sr-only">Choose a payment method</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {PAYMENT_METHODS.map(({ value, label, note, icon: Icon }) => (
                        <label
                          key={value}
                          className={cn(
                            "flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-brand",
                            payment === value ? "border-navy bg-surface ring-1 ring-navy" : "border-line hover:border-muted"
                          )}
                        >
                          <input type="radio" value={value} className="sr-only" {...register("payment", { required: true })} />
                          <Icon className="mt-0.5 size-5 shrink-0 text-navy" aria-hidden />
                          <span>
                            <span className="block font-semibold">{label}</span>
                            <span className="block text-[13px] text-muted">{note}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <BackendNotice className="mt-5">
                      Online payments aren&apos;t connected yet. Placing an order saves it on this device so you can review it; no payment is taken and nothing is
                      shipped until the store&apos;s payment gateway and order system are live.
                    </BackendNotice>
                    <p className="mt-4 flex items-start gap-2 text-[13px] text-muted">
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                      <span>
                        By placing your order you agree to our{" "}
                        <Link href="/terms-and-conditions" className="underline">
                          Terms
                        </Link>{" "}
                        and{" "}
                        <Link href="/return-refund-policy" className="underline">
                          Return Policy
                        </Link>
                        .
                      </span>
                    </p>
                  </fieldset>
                )}

              </div>

              {submitError && (
                <p role="alert" className="mt-5 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
                  {submitError}
                </p>
              )}
              {Object.keys(errors).length > 0 && (
                <p role="alert" className="mt-5 text-sm text-danger">
                  Check the highlighted fields to continue.
                </p>
              )}
            </motion.div>
          </AnimatePresence>
          </div>

          {/* Step navigation — sticks to the bottom of the screen so Continue is always visible */}
          <div className="sticky bottom-0 z-10 flex items-center justify-between gap-3 rounded-b-2xl border-t border-line bg-white/95 px-5 py-3 shadow-[0_-8px_20px_-12px_rgb(6_21_45/0.18)] backdrop-blur sm:px-6">
            {step > 0 ? (
              <button type="button" onClick={() => setStep((s) => s - 1)} className="btn btn-outline">
                <ArrowLeft className="size-4" aria-hidden /> Back
              </button>
            ) : (
              <Link href="/cart" className="btn btn-outline">
                <ArrowLeft className="size-4" aria-hidden /> Cart
              </Link>
            )}
            {isLast ? (
              <button type="submit" disabled={isSubmitting} className="btn btn-primary px-5 sm:px-6">
                <Lock className="size-4" aria-hidden />
                {isSubmitting ? (
                  "Placing order…"
                ) : (
                  <span className="whitespace-nowrap">
                    Place Order<span className="hidden sm:inline"> · {formatPrice(totals.total)}</span>
                  </span>
                )}
              </button>
            ) : (
              <button type="submit" className="btn btn-dark px-5 sm:px-6">
                <span className="whitespace-nowrap">
                  Continue<span className="hidden sm:inline"> to {STEPS[step + 1].label}</span>
                </span>
                <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
          </div>
        </form>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold">Order summary</h2>
          <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-3">
                <div className="relative w-14 shrink-0">
                  <ProductImagePlaceholder src={getProductCover(l.slug)} alt="" sizes="56px" className="rounded-md" />
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-navy text-[11px] font-bold text-white">{l.qty}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold">{l.product.name}</p>
                  <p className="line-clamp-1 text-[12px] text-muted">{Object.values(l.options).join(", ")}</p>
                </div>
                <p className="text-sm font-semibold">{formatPrice(l.lineTotal)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line pt-5">
            <CouponField couponCode={couponCode} couponResult={totals.coupon} />
          </div>
          <div className="mt-5">
            <PriceSummary totals={totals} count={count} />
          </div>
        </div>
      </aside>
    </div>
  );
}
