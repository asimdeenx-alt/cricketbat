import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { getAllBrands, getAllProducts } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cricket Brands – Shop Bats & Gear by Brand",
  description: "Shop cricket bats, protective gear and kits by brand. Compare ranges and find the brand that suits your game.",
  path: "/brands",
});

export default function BrandsPage() {
  const products = getAllProducts();
  return (
    <>
      <PageHeader
        title="Shop by Brand"
        intro="Every brand we stock, with the number of products available in each range."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Brands", href: "/brands" },
        ]}
      />
      <div className="container-x py-10 sm:py-14">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {getAllBrands().map((b) => {
            const count = products.filter((p) => p.brand === b.slug).length;
            return (
              <li key={b.slug}>
                <Link href={`/shop?brand=${b.slug}`} className="group card flex h-full flex-col p-6 transition-shadow hover:shadow-lift">
                  <h2 className="font-display text-2xl font-bold">{b.name}</h2>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{b.blurb}</p>
                  <p className="mt-5 flex items-center justify-between text-sm font-semibold text-navy">
                    {count} products
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
