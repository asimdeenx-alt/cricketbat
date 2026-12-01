import { notFound } from "next/navigation";
import CategoryView from "@/components/category/CategoryView";
import { getAllSubcategories, getCategory, getSubcategory } from "@/lib/data/categories";
import { getCategoryImage } from "@/lib/data/images";
import { getProductsByCategory } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllSubcategories().map((s) => ({ category: s.category, subcategory: s.slug }));
}

export async function generateMetadata({ params }) {
  const { category, subcategory } = await params;
  const sub = getSubcategory(category, subcategory);
  if (!sub) return {};
  return buildMetadata({
    title: sub.metaTitle,
    description: sub.metaDescription,
    path: `/${category}/${sub.slug}`,
    image: getCategoryImage(sub.slug),
  });
}

export default async function SubcategoryPage({ params }) {
  const { category: catSlug, subcategory } = await params;
  const category = getCategory(catSlug);
  const sub = getSubcategory(catSlug, subcategory);
  if (!category || !sub) notFound();

  return (
    <CategoryView
      title={sub.name}
      intro={sub.intro}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: category.name, href: `/${category.slug}` },
        { name: sub.name, href: `/${category.slug}/${sub.slug}` },
      ]}
      chips={[
        { label: `All ${category.navLabel}`, href: `/${category.slug}` },
        ...category.subcategories.map((s) => ({ label: s.name, href: `/${category.slug}/${s.slug}` })),
      ]}
      activeChip={`/${category.slug}/${sub.slug}`}
      products={getProductsByCategory(category.slug, sub.slug)}
    />
  );
}
