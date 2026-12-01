import CheckoutForm from "@/components/checkout/CheckoutForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Checkout",
  description: "Enter your delivery details and choose a payment method to complete your order.",
  path: "/checkout",
  noIndex: true,
});

export default function CheckoutPage() {
  return (
    <div className="bg-surface">
      <div className="container-x pb-10 pt-4 sm:pb-14 sm:pt-5">
        {/* The stepper is the visual title; the H1 stays for screen readers and SEO structure. */}
        <h1 className="sr-only">Checkout</h1>
        <div>
          <CheckoutForm />
        </div>
      </div>
    </div>
  );
}
