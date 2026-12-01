"use client";

import { useMemo, useSyncExternalStore } from "react";
import { createMemoryStore, createPersistentStore } from "@/lib/store/createStore";
import { getProduct } from "@/lib/products";
import { evaluateCoupon } from "@/lib/coupons";
import { SITE } from "@/lib/site";

export const MAX_QTY = 10;

const cartStore = createPersistentStore("cbp:cart:v1", { items: [], coupon: null });
const drawerStore = createMemoryStore(false);

const lineKey = (slug, options = {}) =>
  `${slug}|${Object.keys(options)
    .sort()
    .map((k) => `${k}=${options[k]}`)
    .join(";")}`;

export function computeTotals(lines, couponCode) {
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const mrpTotal = lines.reduce((s, l) => s + l.lineMrp, 0);
  const coupon = couponCode ? evaluateCoupon(couponCode, subtotal) : null;
  const couponDiscount = coupon?.ok ? coupon.discount : 0;
  const shipping = subtotal === 0 || subtotal >= SITE.shipping.freeThreshold ? 0 : SITE.shipping.flatRate;
  return {
    subtotal,
    mrpTotal,
    productSavings: mrpTotal - subtotal,
    coupon,
    couponDiscount,
    shipping,
    freeShippingGap: Math.max(0, SITE.shipping.freeThreshold - subtotal),
    total: Math.max(0, subtotal - couponDiscount + shipping),
  };
}

export function useCart() {
  const cart = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const lines = useMemo(
    () =>
      cart.items
        .map((item) => {
          const product = getProduct(item.slug);
          if (!product) return null;
          return { ...item, product, lineTotal: product.price * item.qty, lineMrp: product.mrp * item.qty };
        })
        .filter(Boolean),
    [cart.items]
  );
  const totals = useMemo(() => computeTotals(lines, cart.coupon), [lines, cart.coupon]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  return { lines, totals, count, couponCode: cart.coupon };
}

export const cartActions = {
  add(slug, options = {}, qty = 1) {
    const key = lineKey(slug, options);
    cartStore.set((c) => {
      const existing = c.items.find((i) => i.key === key);
      const items = existing
        ? c.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
        : [...c.items, { key, slug, options, qty: Math.min(MAX_QTY, qty) }];
      return { ...c, items };
    });
  },
  updateQty(key, qty) {
    const n = Math.max(1, Math.min(MAX_QTY, Number(qty) || 1));
    cartStore.set((c) => ({ ...c, items: c.items.map((i) => (i.key === key ? { ...i, qty: n } : i)) }));
  },
  remove(key) {
    cartStore.set((c) => ({ ...c, items: c.items.filter((i) => i.key !== key) }));
  },
  clear() {
    cartStore.set({ items: [], coupon: null });
  },
  /** Validates against the current subtotal; stores the code only if valid. */
  applyCoupon(code) {
    const { items } = cartStore.get();
    const subtotal = items.reduce((s, i) => s + (getProduct(i.slug)?.price || 0) * i.qty, 0);
    const result = evaluateCoupon(code, subtotal);
    if (result.ok) cartStore.set((c) => ({ ...c, coupon: result.coupon.code }));
    return result;
  },
  removeCoupon() {
    cartStore.set((c) => ({ ...c, coupon: null }));
  },
};

/* ---------------- Add-to-cart that needs a logged-in shopper ---------------- */

const PENDING_KEY = "cbp:pending-add";

/** Remember an add-to-cart a logged-out shopper tried, so it completes after login. */
export function savePendingAdd(item) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(item));
  } catch {
    /* storage blocked: shopper just adds again after login */
  }
}

/** Returns and clears the remembered add-to-cart, if any. */
export function takePendingAdd() {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    sessionStorage.removeItem(PENDING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/* ---------------- Cart drawer open state ---------------- */

export const useCartDrawer = () =>
  useSyncExternalStore(drawerStore.subscribe, drawerStore.getSnapshot, drawerStore.getServerSnapshot);

export const openCartDrawer = () => drawerStore.set(true);
export const closeCartDrawer = () => drawerStore.set(false);
