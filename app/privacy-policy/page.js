import PolicyPage from "@/components/pages/PolicyPage";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your personal information when you browse and shop with us.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy" path="/privacy-policy" intro="What we collect, why, and how we keep it safe." updated="1 November 2026">
      <p>
        This policy explains how {SITE.legalName} (&quot;we&quot;, &quot;us&quot;) handles personal information. Review it with your legal adviser and update it to match
        your actual data practices before launch.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Contact details you provide: name, email address, mobile number.</li>
        <li>Delivery and billing addresses.</li>
        <li>Order history and the products you save to your wishlist.</li>
        <li>Technical data such as browser type and pages visited, used to keep the site working and improve it.</li>
      </ul>
      <p>We do not store your full card details. Payments are processed by our payment partner.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To process and deliver your orders and handle returns.</li>
        <li>To contact you about your order or support requests.</li>
        <li>To send offers and updates, only if you subscribe. You can unsubscribe at any time.</li>
      </ul>

      <h2>Data stored in your browser</h2>
      <p>Your cart and wishlist are saved in your browser&apos;s local storage so they persist between visits. You can clear them at any time from your browser settings.</p>

      <h2>Sharing</h2>
      <p>We share information only with partners needed to fulfil your order — courier, payment and email providers — and when required by law. We never sell your data.</p>

      <h2>Your rights</h2>
      <p>
        You can ask to access, correct or delete your personal information by emailing <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>.
      </p>
    </PolicyPage>
  );
}
