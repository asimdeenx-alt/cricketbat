"use client";

import { useSyncExternalStore } from "react";
import { createPersistentStore } from "@/lib/store/createStore";

const wishlistStore = createPersistentStore("cbp:wishlist:v1", []);

export function useWishlist() {
  const slugs = useSyncExternalStore(wishlistStore.subscribe, wishlistStore.getSnapshot, wishlistStore.getServerSnapshot);
  return { slugs, count: slugs.length, has: (slug) => slugs.includes(slug) };
}

export const wishlistActions = {
  toggle(slug) {
    wishlistStore.set((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));
  },
  remove(slug) {
    wishlistStore.set((list) => list.filter((s) => s !== slug));
  },
  clear() {
    wishlistStore.set([]);
  },
};
