import PageHeader from "@/components/ui/PageHeader";
import TrackOrderForm from "@/components/account/TrackOrderForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Track Your Order",
  description: "Track your cricket equipment order with your order ID and the email or mobile number used at checkout.",
  path: "/track-order",
});

export default function TrackOrderPage() {
  return (
    <>
      <PageHeader
        title="Track Your Order"
        intro="Enter your order ID and the email or mobile number you used at checkout."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Track Order", href: "/track-order" },
        ]}
      />
      <div className="container-x max-w-4xl py-10 sm:py-14">
        <TrackOrderForm />
      </div>
    </>
  );
}
