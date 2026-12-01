"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Heart, LogOut, Package, UserRound } from "lucide-react";
import { Field } from "@/components/checkout/AddressFields";
import PanelSkeleton from "@/components/ui/PanelSkeleton";
import { logout, updateProfile, useSession } from "@/lib/api/auth";
import { useLocalOrders } from "@/lib/api/orders";
import { useWishlist } from "@/lib/store/wishlist";
import { useHydrated } from "@/lib/store/useHydrated";
import { PATTERNS } from "@/lib/data/india";
import { formatDate, formatPrice } from "@/lib/format";

export function SignedOut({ message = "Log in to see your account details, orders and saved addresses." }) {
  return (
    <div className="card mx-auto max-w-md px-6 py-14 text-center">
      <UserRound className="mx-auto size-10 text-muted" aria-hidden />
      <h2 className="mt-4 text-xl font-semibold">You&apos;re not logged in</h2>
      <p className="mt-1 text-muted">{message}</p>
      <Link href="/login" className="btn btn-dark mt-6">
        Log in or create account
      </Link>
    </div>
  );
}

function ProfileForm({ user }) {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm({ defaultValues: { name: user.name, phone: user.phone } });

  const onSubmit = async (data) => {
    const u = await updateProfile(data);
    reset({ name: u.name, phone: u.phone });
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field id="acc-name" label="Full name" error={errors.name}>
        <input id="acc-name" className="field" aria-invalid={errors.name ? "true" : "false"} {...register("name", { required: "Enter your name." })} />
      </Field>
      <Field id="acc-phone" label="Mobile number" error={errors.phone}>
        <input
          id="acc-phone"
          type="tel"
          className="field"
          aria-invalid={errors.phone ? "true" : "false"}
          {...register("phone", { validate: (v) => !v || PATTERNS.phone.test(v) || "Enter a valid 10-digit Indian mobile number." })}
        />
      </Field>
      <Field id="acc-email" label="Email" className="sm:col-span-2">
        <input id="acc-email" className="field bg-surface text-muted" value={user.email} readOnly />
      </Field>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={isSubmitting || !isDirty} className="btn btn-dark">
          Save changes
        </button>
        {saved && !isDirty && <span className="text-sm text-success">Changes saved.</span>}
      </div>
    </form>
  );
}

export default function AccountView() {
  const router = useRouter();
  const user = useSession();
  const orders = useLocalOrders();
  const wishlist = useWishlist();
  const hydrated = useHydrated();

  if (!hydrated) return <PanelSkeleton rows={2} />;
  if (!user) return <SignedOut />;

  const myOrders = orders.filter((o) => o.customer.email.toLowerCase() === user.email);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="card h-fit p-5">
        <p className="text-sm text-muted">Signed in as</p>
        <p className="mt-0.5 text-lg font-semibold">{user.name}</p>
        <p className="truncate text-sm text-muted">{user.email}</p>
        <nav className="mt-5 space-y-1 border-t border-line pt-4 text-[15px]" aria-label="Account">
          <Link href="/account/orders" className="flex items-center gap-2.5 rounded-md px-2 py-2 hover:bg-surface">
            <Package className="size-[18px] text-muted" aria-hidden /> Orders <span className="ml-auto text-sm text-muted">{myOrders.length}</span>
          </Link>
          <Link href="/wishlist" className="flex items-center gap-2.5 rounded-md px-2 py-2 hover:bg-surface">
            <Heart className="size-[18px] text-muted" aria-hidden /> Wishlist <span className="ml-auto text-sm text-muted">{wishlist.count}</span>
          </Link>
          <button
            type="button"
            onClick={async () => {
              await logout();
              router.push("/");
            }}
            className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left hover:bg-surface"
          >
            <LogOut className="size-[18px] text-muted" aria-hidden /> Log out
          </button>
        </nav>
      </aside>

      <div className="space-y-6">
        <section className="card p-5 sm:p-6" aria-labelledby="profile-title">
          <h2 id="profile-title" className="font-display text-2xl font-bold">
            Profile
          </h2>
          <div className="mt-5">
            <ProfileForm user={user} />
          </div>
        </section>

        <section className="card p-5 sm:p-6" aria-labelledby="recent-title">
          <div className="flex items-center justify-between">
            <h2 id="recent-title" className="font-display text-2xl font-bold">
              Recent orders
            </h2>
            {myOrders.length > 0 && (
              <Link href="/account/orders" className="text-sm font-semibold text-navy hover:text-brand-dark">
                View all
              </Link>
            )}
          </div>
          {myOrders.length ? (
            <ul className="mt-4 divide-y divide-line">
              {myOrders.slice(0, 3).map((o) => (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <span>
                    <span className="block font-semibold">{o.id}</span>
                    <span className="text-muted">
                      {formatDate(o.createdAt)} · {o.items.reduce((n, i) => n + i.qty, 0)} items
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-semibold">{formatPrice(o.totals.total)}</span>
                    <span className="text-muted">{o.paymentStatus === "not_processed" ? "Awaiting payment" : o.status}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-muted">
              No orders yet.{" "}
              <Link href="/cricket-bats" className="font-semibold text-navy underline decoration-brand decoration-2 underline-offset-2">
                Find your next bat
              </Link>
              .
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
