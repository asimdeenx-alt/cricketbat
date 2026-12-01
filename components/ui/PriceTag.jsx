import { formatPrice } from "@/lib/format";
import { discountPercent } from "@/lib/products";
import { cn } from "@/lib/format";

export default function PriceTag({ price, mrp, size = "md", className }) {
  const off = discountPercent(price, mrp);
  const large = size === "lg";
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span className={cn("font-bold text-ink", large ? "text-3xl" : "text-lg")}>{formatPrice(price)}</span>
      {off > 0 && (
        <>
          <span className={cn("text-muted line-through", large ? "text-lg" : "text-sm")}>
            <span className="sr-only">Original price </span>
            {formatPrice(mrp)}
          </span>
          <span className={cn("font-semibold text-success", large ? "text-base" : "text-sm")}>{off}% OFF</span>
        </>
      )}
    </div>
  );
}
