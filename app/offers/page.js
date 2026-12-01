import { Tag } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ProductCard from "@/components/product/ProductCard";
import { getAllProducts, discountPercent } from "@/lib/products";
import { COUPONS } from "@/lib/coupons";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Offers & Coupons on Cricket Bats and Gear",
  description: "Current discounts on cricket bats, protective gear and complete kits, plus coupon codes you can apply at checkout.",
  path: "/offers",
});

export default function OffersPage() {
  const deals = getAllProducts()
    .filter((p) => discountPercent(p.price, p.mrp) >= 20)
    .sort((a, b) => discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp));

  return (
    <>
      <PageHeader
        title="Offers"
        intro="Our biggest current discounts, plus coupon codes you can stack on your cart at checkout."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Offers", href: "/offers" },
        ]}
      />
      <section className="container-x py-10 sm:py-12" aria-labelledby="coupons-title">
        <h2 id="coupons-title" className="section-title">
          Coupon codes
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {COUPONS.map((c) => (
            <li key={c.code} className="flex gap-4 rounded-2xl border-2 border-dashed border-brand/50 bg-brand-tint p-5">
              <Tag className="mt-1 size-5 shrink-0 text-brand-dark" aria-hidden />
              <div>
                <p className="font-display text-2xl font-bold tracking-wide">{c.code}</p>
                <p className="mt-1 text-[15px] text-ink/75">{c.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="border-t border-line bg-surface py-10 sm:py-14" aria-labelledby="deals-title">
        <div className="container-x">
          <h2 id="deals-title" className="section-title">
            20% off or more
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {deals.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
