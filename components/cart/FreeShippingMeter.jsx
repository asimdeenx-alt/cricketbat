import { Truck } from "lucide-react";
import { SITE } from "@/lib/site";
import { formatPrice } from "@/lib/format";

export default function FreeShippingMeter({ subtotal }) {
  const threshold = SITE.shipping.freeThreshold;
  const gap = Math.max(0, threshold - subtotal);
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
  return (
    <div className="rounded-lg bg-surface px-3.5 py-3">
      <p className="flex items-center gap-2 text-sm text-ink">
        <Truck className="size-4 text-brand-dark" aria-hidden />
        {gap > 0 ? (
          <span>
            Add <strong>{formatPrice(gap)}</strong> more for free shipping
          </span>
        ) : (
          <span className="font-semibold text-success">Your order ships free</span>
        )}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
        <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
