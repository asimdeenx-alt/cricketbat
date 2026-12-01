"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { Field } from "@/components/checkout/AddressFields";
import BackendNotice from "@/components/ui/BackendNotice";
import { ShoppingCart } from "lucide-react";
import { login, register as registerUser } from "@/lib/api/auth";
import { cartActions, openCartDrawer, takePendingAdd } from "@/lib/store/cart";
import { PATTERNS } from "@/lib/data/india";
import { cn } from "@/lib/format";

function LoginForm({ onDone }) {
  const [error, setError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const onSubmit = async (data) => {
    setError(null);
    try {
      await login(data);
      onDone();
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Field id="login-email" label="Email" error={errors.email}>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          className="field"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", { required: "Enter your email.", pattern: { value: PATTERNS.email, message: "Enter a valid email address." } })}
        />
      </Field>
      <Field id="login-password" label="Password" error={errors.password}>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          className="field"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", { required: "Enter your password." })}
        />
      </Field>
      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}
      <button type="submit" disabled={isSubmitting} className="btn btn-dark w-full">
        {isSubmitting ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}

function RegisterForm({ onDone }) {
  const [error, setError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const onSubmit = async (data) => {
    setError(null);
    try {
      await registerUser(data);
      onDone();
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Field id="reg-name" label="Full name" error={errors.name}>
        <input id="reg-name" autoComplete="name" className="field" aria-invalid={errors.name ? "true" : "false"} {...register("name", { required: "Enter your name." })} />
      </Field>
      <Field id="reg-email" label="Email" error={errors.email}>
        <input
          id="reg-email"
          type="email"
          autoComplete="email"
          className="field"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", { required: "Enter your email.", pattern: { value: PATTERNS.email, message: "Enter a valid email address." } })}
        />
      </Field>
      <Field id="reg-phone" label="Mobile number (optional)" error={errors.phone}>
        <input
          id="reg-phone"
          type="tel"
          autoComplete="tel"
          className="field"
          aria-invalid={errors.phone ? "true" : "false"}
          {...register("phone", { validate: (v) => !v || PATTERNS.phone.test(v) || "Enter a valid 10-digit Indian mobile number." })}
        />
      </Field>
      <Field id="reg-password" label="Password" error={errors.password}>
        <input
          id="reg-password"
          type="password"
          autoComplete="new-password"
          className="field"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", { required: "Create a password.", minLength: { value: 8, message: "Use at least 8 characters." } })}
        />
      </Field>
      <Field id="reg-confirm" label="Confirm password" error={errors.confirm}>
        <input
          id="reg-confirm"
          type="password"
          autoComplete="new-password"
          className="field"
          aria-invalid={errors.confirm ? "true" : "false"}
          {...register("confirm", { validate: (v, values) => v === values.password || "Passwords don't match." })}
        />
      </Field>
      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}
      <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}

export default function AuthForms() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const fromCart = params.get("reason") === "cart";
  const [tab, setTab] = useState("login");

  const done = () => {
    const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/account";
    // Finish the add-to-cart the shopper tried before logging in.
    const pending = takePendingAdd();
    if (pending) {
      cartActions.add(pending.slug, pending.options, pending.qty);
      if (pending.goToCheckout) return router.push("/checkout");
      router.push(safeNext);
      openCartDrawer();
      return;
    }
    router.push(safeNext);
  };

  return (
    <div className="card mx-auto w-full max-w-md p-6 sm:p-8">
      {fromCart && (
        <p className="mb-5 flex items-start gap-2.5 rounded-lg border border-brand/30 bg-brand-tint px-3.5 py-3 text-sm text-ink">
          <ShoppingCart className="mt-0.5 size-4 shrink-0 text-brand-dark" aria-hidden />
          <span>
            <strong className="font-semibold">Log in to add items to your cart.</strong> New here? Create an account — your item will be added automatically.
          </span>
        </p>
      )}
      <div role="tablist" aria-label="Account" className="grid grid-cols-2 rounded-lg bg-surface p-1">
        {[
          ["login", "Log in"],
          ["register", "Create account"],
        ].map(([key, label]) => (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={tab === key}
            aria-controls={`panel-${key}`}
            id={`tab-${key}`}
            onClick={() => setTab(key)}
            className={cn("rounded-md py-2.5 text-sm font-semibold transition-colors", tab === key ? "bg-white text-ink shadow-card" : "text-muted hover:text-ink")}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-6">
        {tab === "login" ? <LoginForm onDone={done} /> : <RegisterForm onDone={done} />}
      </div>
      <BackendNotice className="mt-6">
        Accounts are stored on this device until the store&apos;s account service is connected. Passwords are never saved in the browser.
      </BackendNotice>
    </div>
  );
}
