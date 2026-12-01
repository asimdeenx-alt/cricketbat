"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import QuantityControl from "@/components/ui/QuantityControl";
import { cartActions } from "@/lib/store/cart";
import { getProductCover } from "@/lib/data/images";
import { formatPrice } from "@/lib/format";

/** One cart line, used by the drawer and the cart page. */
export default function CartLine({ line, onNavigate, compact = false }) {
  const { product, options, qty, key } = line;
  const optionText = Object.entries(options || {})
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ");

  return (
    <li className="flex gap-3.5 py-4 sm:gap-4">
      <Link href={`/product/${product.slug}`} onClick={onNavigate} className={compact ? "w-20 shrink-0" : "w-24 shrink-0 sm:w-28"} tabIndex={-1} aria-hidden>
        <ProductImagePlaceholder src={getProductCover(product.slug)} alt="" sizes="112px" className="rounded-lg" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/product/${product.slug}`} onClick={onNavigate} className="line-clamp-2 font-semibold leading-snug text-ink hover:text-navy">
              {product.name}
            </Link>
            {optionText && <p className="mt-0.5 text-[13px] text-muted">{optionText}</p>}
          </div>
          <button
            type="button"
            onClick={() => cartActions.remove(key)}
            aria-label={`Remove ${product.name} from cart`}
            className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-surface hover:text-danger"
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <QuantityControl size="sm" value={qty} onChange={(n) => cartActions.updateQty(key, n)} label={`Quantity for ${product.name}`} />
          <div className="text-right">
            <p className="font-bold">{formatPrice(line.lineTotal)}</p>
            {line.lineMrp > line.lineTotal && <p className="text-xs text-muted line-through">{formatPrice(line.lineMrp)}</p>}
          </div>
        </div>
      </div>
    </li>
  );
}
