import { Suspense } from "react";
import OrderConfirmation from "@/components/checkout/OrderConfirmation";
import PanelSkeleton from "@/components/ui/PanelSkeleton";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Order Confirmation",
  description: "Your order details and status.",
  path: "/checkout/confirmation",
  noIndex: true,
});

export default function ConfirmationPage() {
  return (
    <div className="container-x py-12 sm:py-16">
      <Suspense fallback={<PanelSkeleton rows={2} />}>
        <OrderConfirmation />
      </Suspense>
    </div>
  );
}
