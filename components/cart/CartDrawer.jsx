"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, X } from "lucide-react";
import CartLine from "@/components/cart/CartLine";
import FreeShippingMeter from "@/components/cart/FreeShippingMeter";
import { closeCartDrawer, useCart, useCartDrawer } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";

export default function CartDrawer() {
  const open = useCartDrawer();
  const { lines, totals, count } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && closeCartDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 z-50 bg-navy-deep/60"
            aria-hidden
          />
          <motion.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <h2 id="cart-drawer-title" className="font-display text-2xl font-bold">
                Your Cart {count > 0 && <span className="text-muted">({count})</span>}
              </h2>
              <button type="button" onClick={closeCartDrawer} aria-label="Close cart" autoFocus className="grid size-10 place-items-center rounded-lg hover:bg-surface">
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-surface">
                  <ShoppingCart className="size-7 text-muted" aria-hidden />
                </span>
                <p className="mt-4 text-lg font-semibold">Your cart is empty</p>
                <p className="mt-1 text-sm text-muted">Find your next bat or complete your kit.</p>
                <Link href="/cricket-bats" onClick={closeCartDrawer} className="btn btn-primary mt-6">
                  Shop Cricket Bats
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  <div className="pt-4">
                    <FreeShippingMeter subtotal={totals.subtotal} />
                  </div>
                  <ul className="divide-y divide-line">
                    {lines.map((line) => (
                      <CartLine key={line.key} line={line} onNavigate={closeCartDrawer} compact />
                    ))}
                  </ul>
                </div>
                <div className="border-t border-line px-5 py-4">
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted">Subtotal</dt>
                      <dd className="font-semibold">{formatPrice(totals.subtotal)}</dd>
                    </div>
                    {totals.productSavings > 0 && (
                      <div className="flex justify-between text-success">
                        <dt>You save</dt>
                        <dd className="font-semibold">{formatPrice(totals.productSavings)}</dd>
                      </div>
                    )}
                  </dl>
                  <p className="mt-1.5 text-xs text-muted">Shipping and coupons are calculated at checkout.</p>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <Link href="/cart" onClick={closeCartDrawer} className="btn btn-outline">
                      View Cart
                    </Link>
                    <Link href="/checkout" onClick={closeCartDrawer} className="btn btn-primary">
                      Checkout
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
