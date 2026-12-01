import CartView from "@/components/cart/CartView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shopping Cart",
  description: "Review the items in your cart, apply a coupon and proceed to secure checkout.",
  path: "/cart",
  noIndex: true,
});

export default function CartPage() {
  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Shopping Cart</h1>
      <div className="mt-8">
        <CartView />
      </div>
    </div>
  );
}
