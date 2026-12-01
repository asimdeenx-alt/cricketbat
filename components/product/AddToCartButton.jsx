"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useAddToCart } from "@/lib/store/useAddToCart";
import { defaultOptions } from "@/lib/products";
import { cn } from "@/lib/format";

/**
 * Adds a product to the cart (login required — logged-out shoppers are sent
 * to /login and the item is added after they sign in). Product cards use the
 * default variant; the product page passes the chosen `options` and `qty`.
 */
export default function AddToCartButton({
  product,
  options,
  qty = 1,
  openDrawer = true,
  size = "md",
  fullWidth = true,
  labelClassName,
  className,
  children,
}) {
  const [added, setAdded] = useState(false);
  const addToCart = useAddToCart();

  const onClick = () => {
    const done = addToCart({ slug: product.slug, options: options || defaultOptions(product), qty, openDrawer });
    if (!done) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("btn btn-dark", fullWidth && "w-full", size === "sm" && "btn-sm", size === "lg" && "btn-lg", className)}
      aria-label={children && !labelClassName ? undefined : `Add ${product.name} to cart`}
    >
      {added ? <Check className="size-4" aria-hidden /> : <ShoppingCart className="size-4" aria-hidden />}
      <span className={labelClassName}>{added ? "Added" : children || "Add to Cart"}</span>
    </button>
  );
}
