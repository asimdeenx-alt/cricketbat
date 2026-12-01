"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ClipboardCheck, AlertCircle } from "lucide-react";
import PanelSkeleton from "@/components/ui/PanelSkeleton";
import OrderDetails from "@/components/account/OrderDetails";
import { useLocalOrders } from "@/lib/api/orders";
import { isBackendConnected } from "@/lib/api/client";
import { useHydrated } from "@/lib/store/useHydrated";

export default function OrderConfirmation() {
  const id = useSearchParams().get("order");
  const orders = useLocalOrders();
  const hydrated = useHydrated();
  const order = orders.find((o) => o.id === id);

  if (!hydrated) return <PanelSkeleton rows={2} />;

  if (!order && !isBackendConnected) {
    return (
      <div className="card mx-auto max-w-lg px-6 py-14 text-center">
        <AlertCircle className="mx-auto size-10 text-muted" aria-hidden />
        <h1 className="mt-4 font-display text-3xl font-bold">Order not found</h1>
        <p className="mt-2 text-muted">We couldn&apos;t find that order on this device. Check your order history or track it with your order ID.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/account/orders" className="btn btn-dark">
            Order history
          </Link>
          <Link href="/track-order" className="btn btn-outline">
            Track order
          </Link>
        </div>
      </div>
    );
  }

  const notProcessed = order?.paymentStatus === "not_processed";

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-tint text-brand-dark">
          <ClipboardCheck className="size-8" aria-hidden />
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight">{notProcessed ? "Order saved" : "Thank you for your order"}</h1>
        <p className="mt-2 text-muted">
          Order ID <strong className="text-ink">{id}</strong>
        </p>
      </div>

      {notProcessed && (
        <div className="mt-6 rounded-xl border border-brand/40 bg-brand-tint p-4 text-[15px] text-ink/85">
          <p className="font-semibold text-ink">Payment has not been taken.</p>
          <p className="mt-1">
            This store&apos;s payment gateway and order system aren&apos;t connected yet, so this order is saved on this device only and won&apos;t be shipped. Once payments are
            live, orders placed here will be confirmed by email.
          </p>
        </div>
      )}

      {order && (
        <div className="mt-8">
          <OrderDetails order={order} />
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn btn-primary">
          Continue shopping
        </Link>
        <Link href="/account/orders" className="btn btn-outline">
          View order history
        </Link>
      </div>
    </div>
  );
}
