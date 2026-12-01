import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

export default function FeaturedProducts() {
  const products = getFeaturedProducts().slice(0, 4);
  return (
    <section aria-labelledby="featured-title" className="bg-surface py-14 sm:py-20">
      <div className="container-x">
        <SectionHeading id="featured-title" title="Featured Cricket Bats" href="/cricket-bats" linkLabel="View all bats" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
