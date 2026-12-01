import CategoryView from "@/components/category/CategoryView";
import { getAllProducts } from "@/lib/products";
import { CATEGORIES } from "@/lib/data/categories";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shop All Cricket Equipment – Bats, Protective Gear & Kits",
  description:
    "Browse every cricket bat, glove, pad, helmet, kit bag and complete kit in one place. Filter by category, brand and price, and sort by popularity or newest.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <CategoryView
      title="Shop All Cricket Equipment"
      intro="Bats, protective gear, balls, bags and complete kits. Filter by category, price and brand to find the right fit."
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
      ]}
      chips={CATEGORIES.map((c) => ({ label: c.name, href: `/${c.slug}` }))}
      products={getAllProducts()}
    />
  );
}
