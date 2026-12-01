"use client";

import Link from "next/link";
import { ShoppingCart, ArrowRight, ShieldCheck } from "lucide-react";
import CartLine from "@/components/cart/CartLine";
import CouponField from "@/components/cart/CouponField";
import PriceSummary from "@/components/cart/PriceSummary";
import FreeShippingMeter from "@/components/cart/FreeShippingMeter";
import PanelSkeleton from "@/components/ui/PanelSkeleton";
import { useCart, cartActions } from "@/lib/store/cart";
import { useHydrated } from "@/lib/store/useHydrated";

export default function CartView() {
  const { lines, totals, count, couponCode } = useCart();
  const hydrated = useHydrated();

  if (!hydrated) return <PanelSkeleton />;

  if (lines.length === 0) {
    return (
      <div className="card mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-surface">
          <ShoppingCart className="size-7 text-muted" aria-hidden />
        </span>
        <h2 className="mt-4 text-xl font-semibold">Your cart is empty</h2>
        <p className="mt-1 text-muted">Add a bat or some kit and it will show up here.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/cricket-bats" className="btn btn-primary">
            Shop Cricket Bats
          </Link>
          <Link href="/wishlist" className="btn btn-outline">
            View Wishlist
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-10">
      <section aria-labelledby="cart-items-title">
        <div className="flex items-center justify-between">
          <h2 id="cart-items-title" className="text-lg font-semibold">
            {count} {count === 1 ? "item" : "items"}
          </h2>
          <button type="button" onClick={cartActions.clear} className="text-sm font-medium text-muted hover:text-danger">
            Clear cart
          </button>
        </div>
        <div className="mt-4">
          <FreeShippingMeter subtotal={totals.subtotal} />
        </div>
        <ul className="mt-2 divide-y divide-line">
          {lines.map((line) => (
            <CartLine key={line.key} line={line} />
          ))}
        </ul>
        <Link href="/shop" className="mt-4 inline-flex text-sm font-semibold text-navy hover:text-brand-dark">
          Continue shopping
        </Link>
      </section>

      <aside className="lg:sticky lg:top-28 lg:self-start" aria-labelledby="summary-title">
        <div className="card p-5 sm:p-6">
          <h2 id="summary-title" className="font-display text-2xl font-bold">
            Order summary
          </h2>
          <div className="mt-5">
            <CouponField couponCode={couponCode} couponResult={totals.coupon} />
          </div>
          <div className="mt-5">
            <PriceSummary totals={totals} count={count} />
          </div>
          <Link href="/checkout" className="btn btn-primary btn-lg mt-6 w-full">
            Proceed to Checkout <ArrowRight className="size-5" aria-hidden />
          </Link>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[13px] text-muted">
            <ShieldCheck className="size-4" aria-hidden /> Prices include all taxes
          </p>
        </div>
      </aside>
    </div>
  );
}
