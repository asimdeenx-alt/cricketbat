import Link from "next/link";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import OrderStatus from "@/components/account/OrderStatus";
import { getProductCover } from "@/lib/data/images";
import { formatDate, formatPrice } from "@/lib/format";

const PAYMENT_LABELS = { upi: "UPI", card: "Credit / Debit Card", netbanking: "Net Banking", cod: "Cash on Delivery" };

export default function OrderDetails({ order, showStatus = true }) {
  const a = order.shipping;
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-5 py-4 text-sm">
        <div>
          <p className="font-semibold text-ink">Order {order.id}</p>
          <p className="text-muted">Placed {formatDate(order.createdAt)}</p>
        </div>
        <p className="font-bold text-ink">{formatPrice(order.totals.total)}</p>
      </div>

      {showStatus && (
        <div className="border-b border-line px-5 py-5">
          <OrderStatus order={order} />
        </div>
      )}

      <ul className="divide-y divide-line px-5">
        {order.items.map((item) => (
          <li key={`${item.slug}-${JSON.stringify(item.options)}`} className="flex gap-3.5 py-4">
            <div className="w-16 shrink-0">
              <ProductImagePlaceholder src={getProductCover(item.slug)} alt="" sizes="64px" className="rounded-md" />
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/product/${item.slug}`} className="font-semibold hover:text-navy-soft">
                {item.name}
              </Link>
              <p className="text-[13px] text-muted">
                {Object.values(item.options || {}).join(", ")} {item.options && Object.keys(item.options).length ? "· " : ""}Qty {item.qty}
              </p>
            </div>
            <p className="text-sm font-semibold">{formatPrice(item.price * item.qty)}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-5 border-t border-line px-5 py-5 text-sm sm:grid-cols-2">
        <div>
          <h3 className="font-semibold text-ink">Shipping to</h3>
          <address className="mt-1 not-italic leading-relaxed text-muted">
            {order.customer.name}
            <br />
            {a.line1}
            {a.line2 ? `, ${a.line2}` : ""}
            <br />
            {a.city}, {a.state} {a.pin}
            <br />
            {order.customer.phone}
          </address>
        </div>
        <div>
          <h3 className="font-semibold text-ink">Payment</h3>
          <p className="mt-1 text-muted">{PAYMENT_LABELS[order.paymentMethod]}</p>
          <dl className="mt-3 space-y-1 text-muted">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(order.totals.subtotal)}</dd>
            </div>
            {order.totals.couponDiscount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Coupon {order.coupon}</dt>
                <dd>− {formatPrice(order.totals.couponDiscount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{order.totals.shipping ? formatPrice(order.totals.shipping) : "Free"}</dd>
            </div>
            <div className="flex justify-between font-semibold text-ink">
              <dt>Total</dt>
              <dd>{formatPrice(order.totals.total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
