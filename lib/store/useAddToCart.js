"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/api/auth";
import { cartActions, openCartDrawer, savePendingAdd } from "@/lib/store/cart";

/**
 * Add-to-cart that requires login.
 * Logged out: remembers the item and sends the shopper to /login; the item is
 * added automatically right after they log in or register (see AuthForms).
 * Returns true when the item was added now.
 */
export function useAddToCart() {
  const user = useSession();
  const router = useRouter();
  const pathname = usePathname();

  return ({ slug, options = {}, qty = 1, goToCheckout = false, openDrawer = true }) => {
    if (!user) {
      savePendingAdd({ slug, options, qty, goToCheckout });
      router.push(`/login?next=${encodeURIComponent(pathname)}&reason=cart`);
      return false;
    }
    cartActions.add(slug, options, qty);
    if (goToCheckout) router.push("/checkout");
    else if (openDrawer) openCartDrawer();
    return true;
  };
}
