import { formatPrice } from "@/lib/format";

function Row({ label, value, className = "" }) {
  return (
    <div className={`flex justify-between gap-4 ${className}`}>
      <dt>{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

/** Price breakdown used by the cart page and checkout. */
export default function PriceSummary({ totals, count }) {
  const saved = totals.productSavings + totals.couponDiscount;
  return (
    <div>
      <dl className="space-y-2.5 text-[15px] text-ink/80">
        <Row label={`Price (${count} ${count === 1 ? "item" : "items"})`} value={formatPrice(totals.mrpTotal)} />
        {totals.productSavings > 0 && <Row label="Discount" value={`− ${formatPrice(totals.productSavings)}`} className="text-success" />}
        {totals.couponDiscount > 0 && (
          <Row label={`Coupon (${totals.coupon.coupon.code})`} value={`− ${formatPrice(totals.couponDiscount)}`} className="text-success" />
        )}
        <Row label="Shipping" value={totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)} />
        <div className="flex justify-between gap-4 border-t border-line pt-3 text-lg text-ink">
          <dt className="font-bold">Total</dt>
          <dd className="font-bold tabular-nums">{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {saved > 0 && (
        <p className="mt-3 rounded-lg bg-success/10 px-3 py-2 text-sm font-semibold text-success">You save {formatPrice(saved)} on this order</p>
      )}
    </div>
  );
}
