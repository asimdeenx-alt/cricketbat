import { notFound } from "next/navigation";
import CategoryView from "@/components/category/CategoryView";
import { CATEGORIES, getCategory } from "@/lib/data/categories";
import { getCategoryImage } from "@/lib/data/images";
import { getProductsByCategory } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildMetadata({
    title: category.metaTitle,
    description: category.metaDescription,
    path: `/${category.slug}`,
    image: getCategoryImage(category.slug),
  });
}

export default async function CategoryPage({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const chips = category.subcategories.length
    ? [{ label: `All ${category.navLabel}`, href: `/${category.slug}` }, ...category.subcategories.map((s) => ({ label: s.name, href: `/${category.slug}/${s.slug}` }))]
    : [];

  return (
    <CategoryView
      title={category.name}
      intro={category.intro}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: category.name, href: `/${category.slug}` },
      ]}
      chips={chips}
      activeChip={`/${category.slug}`}
      products={getProductsByCategory(category.slug)}
      seoContent={category.seoContent}
    />
  );
}
