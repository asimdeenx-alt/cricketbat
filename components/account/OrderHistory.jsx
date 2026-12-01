"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import OrderDetails from "@/components/account/OrderDetails";
import PanelSkeleton from "@/components/ui/PanelSkeleton";
import { SignedOut } from "@/components/account/AccountView";
import { useSession } from "@/lib/api/auth";
import { useLocalOrders } from "@/lib/api/orders";
import { useHydrated } from "@/lib/store/useHydrated";

export default function OrderHistory() {
  const user = useSession();
  const orders = useLocalOrders();
  const hydrated = useHydrated();

  if (!hydrated) return <PanelSkeleton rows={2} />;
  if (!user) return <SignedOut message="Log in to see orders placed with your email address." />;

  const mine = orders.filter((o) => o.customer.email.toLowerCase() === user.email);

  if (!mine.length) {
    return (
      <div className="card mx-auto max-w-md px-6 py-14 text-center">
        <Package className="mx-auto size-10 text-muted" aria-hidden />
        <h2 className="mt-4 text-xl font-semibold">No orders yet</h2>
        <p className="mt-1 text-muted">Orders you place with {user.email} will appear here.</p>
        <Link href="/shop" className="btn btn-primary mt-6">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-6">
      {mine.map((o) => (
        <li key={o.id}>
          <OrderDetails order={o} />
        </li>
      ))}
    </ul>
  );
}
