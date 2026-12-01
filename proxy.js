import { NextResponse } from "next/server";
import { CATEGORIES } from "@/lib/data/categories";
import { PRODUCTS } from "@/lib/data/products";

/**
 * Returns a real HTTP 404 for unknown category / product URLs.
 *
 * With Cache Components, unknown dynamic params would otherwise stream a
 * 200 response with a noindex tag (a "soft 404"). Rewriting them to a path
 * that matches no route makes Next.js serve app/not-found.js with status 404.
 *
 * When you add a new top-level static page (e.g. /blog), add it to STATIC_PAGES.
 */
const STATIC_PAGES = new Set([
  "shop", "cart", "checkout", "wishlist", "login", "account", "track-order", "about-us", "contact-us", "faqs",
  "shipping-policy", "return-refund-policy", "privacy-policy", "terms-and-conditions", "brands", "offers", "opengraph-image",
]);
const STATIC_NESTED = new Set(["account/orders", "checkout/confirmation"]);

const categories = new Map(CATEGORIES.map((c) => [c.slug, new Set(c.subcategories.map((s) => s.slug))]));
const products = new Set(PRODUCTS.map((p) => p.slug));

function isKnown(segments) {
  const [a, b] = segments;
  if (segments.length === 0) return true;
  if (a === "product") return segments.length === 2 && products.has(b);
  if (segments.length === 1) return STATIC_PAGES.has(a) || categories.has(a);
  if (segments.length === 2) return STATIC_NESTED.has(`${a}/${b}`) || Boolean(categories.get(a)?.has(b));
  return true; // deeper paths match no route and already return 404
}

export function proxy(request) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  if (isKnown(segments)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_not-found/_/_/_", request.url));
}

export const config = {
  // Pages only: skip Next internals, API routes and files with an extension.
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
