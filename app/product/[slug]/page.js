import { notFound } from "next/navigation";
import Link from "next/link";
import { BadgeCheck, RotateCcw, Truck, Check } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import RatingStars from "@/components/ui/RatingStars";
import PriceTag from "@/components/ui/PriceTag";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchasePanel from "@/components/product/ProductPurchasePanel";
import ProductCard from "@/components/product/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAllProducts, getBrand, getProduct, getProductTrail, getRelatedProducts } from "@/lib/products";
import { getProductImages } from "@/lib/data/images";
import { buildMetadata, productSchema } from "@/lib/seo";
import { formatPrice } from "@/lib/format";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const brand = getBrand(product.brand)?.name;
  return buildMetadata({
    title: `${product.name} – Buy Online at ${formatPrice(product.price)}`,
    description: `${product.name}${brand ? ` by ${brand}` : ""}: ${product.short}. ${product.description[0]}`.slice(0, 158),
    path: `/product/${product.slug}`,
    image: getProductImages(product.slug)[0],
  });
}

const ASSURANCES = [
  { icon: BadgeCheck, text: "100% genuine product" },
  { icon: Truck, text: `Free shipping above ₹${SITE.shipping.freeThreshold.toLocaleString("en-IN")}` },
  { icon: RotateCcw, text: `${SITE.shipping.returnDays}-day easy returns` },
];

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const trail = getProductTrail(product);
  const brand = getBrand(product.brand);
  const related = getRelatedProducts(product);
  const categoryName = trail[trail.length - 2]?.name;

  return (
    <>
      <div className="container-x pt-6">
        <Breadcrumbs items={trail} />
      </div>

      <section className="container-x grid gap-8 py-8 lg:grid-cols-2 lg:gap-14 lg:py-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductGallery images={getProductImages(product.slug)} name={product.name} />
        </div>

        <div>
          {brand && (
            <Link href={`/shop?brand=${brand.slug}`} className="text-sm font-semibold text-brand-dark hover:underline">
              {brand.name}
            </Link>
          )}
          <h1 className="mt-1 font-display text-[34px] font-bold leading-[1.05] tracking-tight sm:text-[42px]">{product.name}</h1>
          <a href="#reviews" className="mt-3 inline-block">
            <RatingStars value={product.rating} count={product.reviewCount} size="md" />
          </a>
          <div className="mt-5 border-y border-line py-5">
            <PriceTag price={product.price} mrp={product.mrp} size="lg" />
            <p className="mt-1 text-sm text-muted">
              Inclusive of all taxes.{" "}
              {product.mrp > product.price && <span className="font-semibold text-success">You save {formatPrice(product.mrp - product.price)}.</span>}
            </p>
          </div>

          <p className="mt-5 text-[16px] leading-relaxed text-ink/80">{product.short}.</p>
          {product.willow && (
            <p className="mt-3 inline-flex rounded-md bg-brand-tint px-2.5 py-1 text-sm font-semibold text-ink">Willow: {product.willow}</p>
          )}

          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-[15px] text-ink/85">
                <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={3} aria-hidden />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <ProductPurchasePanel product={product} />
          </div>

          <ul className="mt-6 grid grid-cols-3 gap-2 text-center">
            {ASSURANCES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex flex-col items-center gap-1.5 rounded-xl bg-surface px-2 py-3 text-[12px] font-medium leading-tight text-ink/80 sm:text-[13px]">
                <Icon className="size-5 text-brand-dark" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="container-x grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-16">
          <div>
            <h2 className="section-title">Product description</h2>
            <div className="mt-4 space-y-4 text-[16px] leading-7 text-ink/80">
              {product.description.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="section-title">Specifications</h2>
            <table className="mt-4 w-full overflow-hidden rounded-xl border border-line bg-white text-left text-[15px]">
              <tbody>
                {Object.entries(product.specs).map(([k, v]) => (
                  <tr key={k} className="border-b border-line last:border-0">
                    <th scope="row" className="w-2/5 bg-surface/60 px-4 py-3 font-medium text-muted">
                      {k}
                    </th>
                    <td className="px-4 py-3 font-medium text-ink">{v}</td>
                  </tr>
                ))}
                {brand && (
                  <tr>
                    <th scope="row" className="bg-surface/60 px-4 py-3 font-medium text-muted">
                      Brand
                    </th>
                    <td className="px-4 py-3 font-medium text-ink">{brand.name}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="reviews" className="container-x py-12 lg:py-16" aria-labelledby="reviews-title">
        <h2 id="reviews-title" className="section-title">
          Ratings &amp; reviews
        </h2>
        <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-line p-6 sm:flex-row sm:items-center sm:gap-10">
          <div>
            <p className="font-display text-5xl font-bold leading-none">{product.rating.toFixed(1)}</p>
            <RatingStars value={product.rating} size="md" className="mt-2" />
            <p className="mt-1.5 text-sm text-muted">Based on {product.reviewCount} ratings</p>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            Written reviews from verified buyers of this product will appear here. Questions about sizing or willow grade? Our team can help on the{" "}
            <Link href="/contact-us" className="font-semibold text-navy underline decoration-brand decoration-2 underline-offset-2">
              contact page
            </Link>
            .
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface py-12 lg:py-16" aria-labelledby="related-title">
          <div className="container-x">
            <SectionHeading id="related-title" title="You may also like" href={trail[trail.length - 2]?.href} linkLabel={`More ${categoryName}`} />
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd data={productSchema(product, categoryName)} />
    </>
  );
}
