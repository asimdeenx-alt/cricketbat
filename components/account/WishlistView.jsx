"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { useWishlist, wishlistActions } from "@/lib/store/wishlist";
import { useHydrated } from "@/lib/store/useHydrated";
import { getProduct } from "@/lib/products";

export default function WishlistView() {
  const { slugs } = useWishlist();
  const hydrated = useHydrated();
  const products = slugs.map(getProduct).filter(Boolean);

  if (!hydrated) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" aria-busy="true">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-placeholder" />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="card mx-auto max-w-md px-6 py-14 text-center">
        <Heart className="mx-auto size-10 text-muted" aria-hidden />
        <h2 className="mt-4 text-xl font-semibold">Your wishlist is empty</h2>
        <p className="mt-1 text-muted">Tap the heart on any product to save it here for later.</p>
        <Link href="/cricket-bats" className="btn btn-primary mt-6">
          Browse cricket bats
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-muted">
          {products.length} saved {products.length === 1 ? "item" : "items"}
        </p>
        <button type="button" onClick={wishlistActions.clear} className="text-sm font-medium text-muted hover:text-danger">
          Clear wishlist
        </button>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
