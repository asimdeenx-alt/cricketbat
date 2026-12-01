import Link from "next/link";
import PolicyPage from "@/components/pages/PolicyPage";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Shipping Policy – Delivery Times & Charges",
  description: `Shipping charges, dispatch times and delivery timelines for ${SITE.name} orders across India. Free shipping on orders above ₹2,999.`,
  path: "/shipping-policy",
});

const s = SITE.shipping;

export default function ShippingPolicyPage() {
  return (
    <PolicyPage title="Shipping Policy" path="/shipping-policy" intro="How and when your order reaches you." updated="1 November 2026">
      <h2>Shipping charges</h2>
      <ul>
        <li>Free shipping on all orders above ₹{s.freeThreshold.toLocaleString("en-IN")}.</li>
        <li>A flat shipping charge of ₹{s.flatRate} applies to orders below ₹{s.freeThreshold.toLocaleString("en-IN")}.</li>
        <li>Shipping charges are shown in your order summary before you pay.</li>
      </ul>

      <h2>Dispatch and delivery times</h2>
      <p>
        Orders are dispatched within {s.dispatchDays} after payment is confirmed. Delivery usually takes {s.deliveryDays} after dispatch, depending on your PIN code.
        Remote locations may take longer.
      </p>

      <h2>Tracking your order</h2>
      <p>
        Once your order ships you will receive a tracking link by email and SMS. You can also check progress on our <Link href="/track-order">Track Order</Link> page.
      </p>

      <h2>Damaged or missing items</h2>
      <p>
        Please check your parcel on delivery. If the packaging is damaged or an item is missing, contact us within 48 hours of delivery with photos of the package
        and we will arrange a replacement or refund.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about delivery? Email <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a> or visit our <Link href="/contact-us">contact page</Link>.
      </p>
    </PolicyPage>
  );
}
