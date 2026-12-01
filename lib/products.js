/**
 * Product data access layer.
 * Everything else in the app reads products through these helpers, so
 * swapping the sample catalogue for an API later only touches this file.
 */
import { PRODUCTS, BRANDS } from "@/lib/data/products";
import { getCategory, getSubcategory } from "@/lib/data/categories";

export const getAllProducts = () => PRODUCTS;

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug) || null;

export const getFeaturedProducts = () => PRODUCTS.filter((p) => p.featured);

export const getProductsByCategory = (category, subcategory) =>
  PRODUCTS.filter((p) => p.category === category && (!subcategory || p.subcategory === subcategory));

export const getBrand = (slug) => BRANDS.find((b) => b.slug === slug) || null;

export const getAllBrands = () => BRANDS;

export const discountPercent = (price, mrp) => (mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);

export function getRelatedProducts(product, limit = 4) {
  const sameSub = PRODUCTS.filter((p) => p.slug !== product.slug && p.subcategory && p.subcategory === product.subcategory);
  const sameCat = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category && !sameSub.includes(p));
  const rest = PRODUCTS.filter((p) => p.slug !== product.slug && !sameSub.includes(p) && !sameCat.includes(p));
  return [...sameSub, ...sameCat, ...rest.sort((a, b) => b.popularity - a.popularity)].slice(0, limit);
}

/** Labels and links used by breadcrumbs and product meta. */
export function getProductTrail(product) {
  const cat = getCategory(product.category);
  const sub = product.subcategory ? getSubcategory(product.category, product.subcategory) : null;
  const trail = [{ name: "Home", href: "/" }];
  if (cat) trail.push({ name: cat.name, href: `/${cat.slug}` });
  if (sub) trail.push({ name: sub.name, href: `/${cat.slug}/${sub.slug}` });
  trail.push({ name: product.name, href: `/product/${product.slug}` });
  return trail;
}

/** Default variant selection: first value of each option group. */
export const defaultOptions = (product) =>
  Object.fromEntries((product.options || []).map((o) => [o.name, o.values[0]]));

/* ---------------- Search / filter / sort (used client-side) ---------------- */

export const SORTS = [
  { value: "popular", label: "Popularity" },
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const PRICE_RANGES = [
  { value: "0-2000", label: "Under ₹2,000", min: 0, max: 1999 },
  { value: "2000-5000", label: "₹2,000 – ₹5,000", min: 2000, max: 5000 },
  { value: "5000-10000", label: "₹5,000 – ₹10,000", min: 5000, max: 10000 },
  { value: "10000-", label: "Above ₹10,000", min: 10000, max: Infinity },
];

const normalise = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ");

export function matchesQuery(product, query) {
  if (!query) return true;
  const brand = getBrand(product.brand)?.name || "";
  const haystack = normalise(
    [product.name, brand, product.short, product.willow, product.category, product.subcategory].filter(Boolean).join(" ")
  );
  return normalise(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function filterAndSort(products, { q, subcategories = [], brands = [], price, sort = "popular" }) {
  const range = PRICE_RANGES.find((r) => r.value === price);
  const list = products.filter(
    (p) =>
      matchesQuery(p, q) &&
      (subcategories.length === 0 || subcategories.includes(p.subcategory || p.category)) &&
      (brands.length === 0 || brands.includes(p.brand)) &&
      (!range || (p.price >= range.min && p.price <= range.max))
  );
  const sorters = {
    popular: (a, b) => b.popularity - a.popularity,
    newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  };
  return [...list].sort(sorters[sort] || sorters.popular);
}
