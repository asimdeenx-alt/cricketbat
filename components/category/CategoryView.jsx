import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ProductListing from "@/components/product/ProductListing";
import ListingSkeleton from "@/components/product/ListingSkeleton";
import JsonLd from "@/components/ui/JsonLd";
import { itemListSchema } from "@/lib/seo";
import { cn } from "@/lib/format";

/**
 * Shared layout for /shop, category and subcategory pages:
 * header + breadcrumbs, optional sub-navigation chips, product listing,
 * and SEO copy below the grid.
 */
export default function CategoryView({ title, intro, breadcrumbs, products, chips, activeChip, seoContent }) {
  return (
    <>
      <PageHeader title={title} intro={intro} breadcrumbs={breadcrumbs}>
        {chips?.length > 0 && (
          <nav aria-label="Sections" className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {chips.map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                aria-current={chip.href === activeChip ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  chip.href === activeChip ? "border-brand bg-brand text-navy-deep" : "border-white/20 text-white/85 hover:border-white/60 hover:text-white"
                )}
              >
                {chip.label}
              </Link>
            ))}
          </nav>
        )}
      </PageHeader>

      <div className="container-x py-10 sm:py-14">
        <Suspense fallback={<ListingSkeleton />}>
          <ProductListing products={products} />
        </Suspense>
      </div>

      {seoContent?.length > 0 && (
        <section className="border-t border-line bg-surface">
          <div className="container-x py-12 sm:py-16">
            <div className="grid gap-10 md:grid-cols-2">
              {seoContent.map((block) => (
                <div key={block.heading}>
                  <h2 className="font-display text-2xl font-bold text-ink">{block.heading}</h2>
                  <p className="mt-3 max-w-prose leading-7 text-ink/75">{block.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <JsonLd data={itemListSchema(products)} />
    </>
  );
}
