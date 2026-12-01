import { CATEGORIES } from "@/lib/data/categories";
import { getAllProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";
import { getProductImages } from "@/lib/data/images";

/** Indexable pages only — cart, checkout, account and wishlist are excluded. */
export default function sitemap() {
  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/shop", priority: 0.9, changeFrequency: "daily" },
    { path: "/offers", priority: 0.7, changeFrequency: "weekly" },
    { path: "/brands", priority: 0.6, changeFrequency: "monthly" },
    { path: "/about-us", priority: 0.5, changeFrequency: "yearly" },
    { path: "/contact-us", priority: 0.5, changeFrequency: "yearly" },
    { path: "/faqs", priority: 0.5, changeFrequency: "monthly" },
    { path: "/track-order", priority: 0.3, changeFrequency: "yearly" },
    { path: "/shipping-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/return-refund-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
  ];

  const categoryPages = CATEGORIES.flatMap((c) => [
    { path: `/${c.slug}`, priority: 0.9, changeFrequency: "weekly" },
    ...c.subcategories.map((s) => ({ path: `/${c.slug}/${s.slug}`, priority: 0.8, changeFrequency: "weekly" })),
  ]);

  const productPages = getAllProducts().map((p) => {
    const images = getProductImages(p.slug).filter(Boolean).map(absoluteUrl);
    return { path: `/product/${p.slug}`, priority: 0.8, changeFrequency: "weekly", lastModified: p.addedAt, ...(images.length ? { images } : {}) };
  });

  return [...staticPages, ...categoryPages, ...productPages].map(({ path, ...rest }) => ({ url: absoluteUrl(path), ...rest }));
}
