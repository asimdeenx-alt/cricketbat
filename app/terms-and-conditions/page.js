import Link from "next/link";
import PolicyPage from "@/components/pages/PolicyPage";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${SITE.name} website and buying cricket equipment from us.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions" path="/terms-and-conditions" intro="The terms that apply when you use this site and place an order." updated="1 November 2026">
      <p>Review these terms with your legal adviser and adapt them to your business before launch.</p>

      <h2>Using this website</h2>
      <p>By using this website you agree to these terms. Content on this site, including text, logos and product descriptions, belongs to {SITE.legalName} and may not be reused without permission.</p>

      <h2>Products and pricing</h2>
      <ul>
        <li>All prices are in Indian Rupees (INR) and include applicable taxes.</li>
        <li>Willow is a natural material: grain pattern, colour and weight vary slightly from bat to bat and from product photos.</li>
        <li>We may correct pricing errors. If a price was listed incorrectly, we will contact you before processing the order.</li>
      </ul>

      <h2>Orders</h2>
      <p>An order is confirmed only after payment succeeds (or, for Cash on Delivery, after we confirm the order with you). We may cancel orders we cannot fulfil and will refund any amount paid in full.</p>

      <h2>Coupons</h2>
      <p>Coupons are subject to the conditions shown with each code, cannot be combined unless stated, and have no cash value.</p>

      <h2>Returns</h2>
      <p>
        Returns and refunds follow our <Link href="/return-refund-policy">Return &amp; Refund Policy</Link>.
      </p>

      <h2>Liability</h2>
      <p>Cricket involves a hard ball and risk of injury. Always use appropriate protective equipment and follow coaching guidance. Our liability is limited to the value of the products purchased.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Disputes are subject to the jurisdiction of the courts at your registered business location.</p>
    </PolicyPage>
  );
}
