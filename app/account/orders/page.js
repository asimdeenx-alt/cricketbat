import Breadcrumbs from "@/components/ui/Breadcrumbs";
import OrderHistory from "@/components/account/OrderHistory";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Order History",
  description: "View your past orders and their status.",
  path: "/account/orders",
  noIndex: true,
});

export default function OrdersPage() {
  return (
    <div className="bg-surface">
      <div className="container-x max-w-4xl py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "My Account", href: "/account" },
            { name: "Order History", href: "/account/orders" },
          ]}
        />
        <h1 className="mb-8 mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Order History</h1>
        <OrderHistory />
      </div>
    </div>
  );
}
