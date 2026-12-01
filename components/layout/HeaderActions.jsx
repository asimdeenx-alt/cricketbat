"use client";

import Link from "next/link";
import { Heart, ShoppingCart, UserRound } from "lucide-react";
import { useCart, openCartDrawer } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";
import { useSession } from "@/lib/api/auth";

function CountBadge({ value }) {
  if (!value) return null;
  return (
    <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[11px] font-bold leading-none text-navy-deep">
      {value > 99 ? "99+" : value}
    </span>
  );
}

const iconBtn = "relative grid size-10 place-items-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white";

export default function HeaderActions() {
  const { count } = useCart();
  const wishlist = useWishlist();
  const user = useSession();

  return (
    <div className="ml-auto flex items-center gap-0.5 lg:ml-0">
      <Link href="/account" className={`${iconBtn} hidden sm:grid`} aria-label={user ? `My account (${user.name})` : "Log in or create an account"}>
        <UserRound className="size-[22px]" aria-hidden />
      </Link>
      <Link href="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlist.count} items`}>
        <Heart className="size-[22px]" aria-hidden />
        <CountBadge value={wishlist.count} />
      </Link>
      <button type="button" onClick={openCartDrawer} className={iconBtn} aria-label={`Open cart, ${count} items`}>
        <ShoppingCart className="size-[22px]" aria-hidden />
        <CountBadge value={count} />
      </button>
    </div>
  );
}
