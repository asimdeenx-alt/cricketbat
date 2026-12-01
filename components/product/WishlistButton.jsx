"use client";

import { Heart } from "lucide-react";
import { useWishlist, wishlistActions } from "@/lib/store/wishlist";
import { cn } from "@/lib/format";

export default function WishlistButton({ slug, name, variant = "icon", className }) {
  const { has } = useWishlist();
  const saved = has(slug);
  const label = saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`;

  if (variant === "full") {
    return (
      <button type="button" onClick={() => wishlistActions.toggle(slug)} aria-pressed={saved} className={cn("btn btn-outline", className)}>
        <Heart className={cn("size-[18px]", saved && "fill-danger text-danger")} aria-hidden />
        {saved ? "Saved to Wishlist" : "Add to Wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => wishlistActions.toggle(slug)}
      aria-pressed={saved}
      aria-label={label}
      title={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "grid size-9 place-items-center rounded-full bg-white text-ink shadow-card ring-1 ring-black/5 transition-colors hover:text-danger",
        className
      )}
    >
      <Heart className={cn("size-[18px]", saved && "fill-danger text-danger")} aria-hidden />
    </button>
  );
}
