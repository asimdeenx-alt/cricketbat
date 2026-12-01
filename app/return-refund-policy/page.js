import Link from "next/link";
import PolicyPage from "@/components/pages/PolicyPage";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Return & Refund Policy – 7-Day Easy Returns",
  description: `${SITE.name} offers 7-day returns and exchanges on unused products. Learn what can be returned, how refunds work and how to start a return.`,
  path: "/return-refund-policy",
});

export default function ReturnPolicyPage() {
  const days = SITE.shipping.returnDays;
  return (
    <PolicyPage title="Return & Refund Policy" path="/return-refund-policy" intro={`Hassle-free returns and exchanges within ${days} days of delivery.`} updated="1 November 2026">
      <h2>Eligibility</h2>
      <p>You can return or exchange a product within {days} days of delivery if:</p>
      <ul>
        <li>It is unused and in its original condition, with all tags and packaging.</li>
        <li>Bats have not been knocked-in, oiled, marked or used to hit a ball.</li>
        <li>You have the order ID and proof of purchase.</li>
      </ul>

      <h2>Items that can&apos;t be returned</h2>
      <ul>
        <li>Used bats, or bats showing ball marks or knocking-in marks (unless faulty).</li>
        <li>Abdominal guards and inner gloves, for hygiene reasons, once unsealed.</li>
        <li>Products damaged through misuse.</li>
      </ul>

      <h2>Faulty products</h2>
      <p>
        Willow is a natural material and surface cracks can appear with use; these are normal. If a bat develops a structural fault (such as a handle or toe failure)
        under normal use, contact us with photos and your order ID and we will assess it for repair or replacement.
      </p>

      <h2>How to start a return</h2>
      <ul>
        <li>
          Email <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a> or use our <Link href="/contact-us">contact form</Link> with your order ID and reason for return.
        </li>
        <li>We will arrange a pickup where available, or share the return address.</li>
        <li>Once the item reaches us and passes inspection, we process your refund or exchange.</li>
      </ul>

      <h2>Refunds</h2>
      <p>
        Refunds are issued to the original payment method within 5–7 business days of the return passing inspection. Cash on Delivery orders are refunded by bank
        transfer or UPI. Original shipping charges are non-refundable unless the product was faulty or incorrect.
      </p>
    </PolicyPage>
  );
}
