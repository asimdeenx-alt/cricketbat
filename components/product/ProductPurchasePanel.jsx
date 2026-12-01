"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import QuantityControl from "@/components/ui/QuantityControl";
import AddToCartButton from "@/components/product/AddToCartButton";
import WishlistButton from "@/components/product/WishlistButton";
import DeliveryChecker from "@/components/product/DeliveryChecker";
import { useAddToCart } from "@/lib/store/useAddToCart";
import { defaultOptions } from "@/lib/products";
import { cn } from "@/lib/format";

/** Variant selection (size, weight…), quantity, Add to Cart, Buy Now, delivery check. */
export default function ProductPurchasePanel({ product }) {
  const [selected, setSelected] = useState(() => defaultOptions(product));
  const [qty, setQty] = useState(1);
  const addToCart = useAddToCart();

  // Login required: logged-out shoppers go to /login, then straight to checkout.
  const buyNow = () => addToCart({ slug: product.slug, options: selected, qty, goToCheckout: true });

  return (
    <div className="space-y-6">
      {product.options.map((group) => (
        <fieldset key={group.name}>
          <legend className="mb-2.5 text-[15px] font-semibold">
            {group.name}: <span className="font-normal text-muted">{selected[group.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {group.values.map((value) => {
              const active = selected[group.name] === value;
              return (
                <label
                  key={value}
                  className={cn(
                    "cursor-pointer rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand",
                    active ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-ink"
                  )}
                >
                  <input
                    type="radio"
                    name={group.name}
                    value={value}
                    checked={active}
                    onChange={() => setSelected((s) => ({ ...s, [group.name]: value }))}
                    className="sr-only"
                  />
                  {value}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div>
        <p className="mb-2.5 text-[15px] font-semibold" id="qty-label">
          Quantity
        </p>
        <QuantityControl value={qty} onChange={setQty} label="Quantity" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <AddToCartButton product={product} options={selected} qty={qty} size="lg" />
        <button type="button" onClick={buyNow} className="btn btn-primary btn-lg w-full">
          <Zap className="size-4" aria-hidden /> Buy Now
        </button>
      </div>
      <WishlistButton slug={product.slug} name={product.name} variant="full" className="w-full" />

      <DeliveryChecker price={product.price} />
    </div>
  );
}
