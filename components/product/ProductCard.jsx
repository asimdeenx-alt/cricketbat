import Link from "next/link";
import { Star } from "lucide-react";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import WishlistButton from "@/components/product/WishlistButton";
import AddToCartButton from "@/components/product/AddToCartButton";
import { getProductCover } from "@/lib/data/images";
import { discountPercent } from "@/lib/products";
import { cn, formatPrice } from "@/lib/format";

const BADGE_STYLES = {
  Bestseller: "bg-brand text-navy-deep",
  New: "bg-navy text-white",
  "Limited Stock": "bg-danger text-white",
};

/** Up to two short spec chips, e.g. "Kashmir Willow" · "Grade 2", or "3 sizes". */
function getChips(product) {
  const chips = [product.willow, product.specs?.Grade].filter(Boolean);
  if (chips.length < 2) {
    for (const o of product.options || []) {
      if (chips.length >= 2) break;
      chips.push(`${o.values.length} ${o.name.toLowerCase()}${o.values.length > 1 && !o.name.endsWith("s") ? "s" : ""}`);
    }
  }
  return chips.slice(0, 2);
}

export default function ProductCard({ product, headingLevel = "h3", priority = false }) {
  const Heading = headingLevel;
  const href = `/product/${product.slug}`;
  const off = discountPercent(product.price, product.mrp);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-shadow duration-200 hover:shadow-lift">
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden>
          <ProductImagePlaceholder
            src={getProductCover(product.slug)}
            alt={product.name}
            aspect="aspect-square"
            fit="contain"
            priority={priority}
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        {product.badge && (
          <span
            className={cn(
              "absolute left-2.5 top-2.5 rounded-md px-2 py-1 text-[11px] font-bold leading-none sm:left-3 sm:top-3 sm:text-xs",
              BADGE_STYLES[product.badge] || "bg-white text-ink"
            )}
          >
            {product.badge}
          </span>
        )}
        <WishlistButton slug={product.slug} name={product.name} className="absolute right-2.5 top-2.5 sm:right-3 sm:top-3" />
      </div>

      {/* White panel overlapping the image */}
      <div className="relative -mt-4 flex flex-1 flex-col rounded-t-2xl bg-white px-3 pb-3 pt-3.5 sm:px-4 sm:pb-4 sm:pt-4">
        <Heading className="font-display text-[17px] font-bold leading-tight text-ink sm:text-[20px]">
          <Link href={href} className="line-clamp-1 hover:text-navy-soft">
            {product.name}
          </Link>
        </Heading>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {getChips(product).map((chip, i) => (
            <span
              key={chip}
              className={cn(
                "rounded border border-line px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-none tracking-wide text-muted sm:text-[11px]",
                i > 0 && "hidden sm:inline-block"
              )}
            >
              {chip}
            </span>
          ))}
          <span className="ml-auto flex items-center gap-0.5 text-[12px] font-semibold text-ink" aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} ratings`}>
            <Star className="size-3.5 text-brand" fill="currentColor" strokeWidth={0} aria-hidden />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-muted sm:text-sm">{product.description[0]}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Price</p>
            <p className="text-[17px] font-bold leading-tight text-ink sm:text-xl">{formatPrice(product.price)}</p>
            {off > 0 && (
              <p className="text-[11px] leading-tight sm:text-xs">
                <span className="text-muted line-through">
                  <span className="sr-only">Original price </span>
                  {formatPrice(product.mrp)}
                </span>{" "}
                <span className="font-semibold text-success">{off}% off</span>
              </p>
            )}
          </div>
          <AddToCartButton
            product={product}
            size="sm"
            fullWidth={false}
            className="shrink-0 px-3 sm:px-4"
            labelClassName="hidden sm:inline"
          >
            Add to cart
          </AddToCartButton>
        </div>
      </div>
    </article>
  );
}
