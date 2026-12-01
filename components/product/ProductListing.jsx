"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import ProductFilters from "@/components/product/ProductFilters";
import { SORTS, filterAndSort, getBrand } from "@/lib/products";
import { getAllSubcategories, getCategory } from "@/lib/data/categories";

const PAGE_SIZE = 12;

const listParam = (sp, key) => (sp.get(key) ? sp.get(key).split(",").filter(Boolean) : []);

function buildFacets(products) {
  const subNames = Object.fromEntries(getAllSubcategories().map((s) => [s.slug, s.name]));
  const count = (key) =>
    products.reduce((acc, p) => {
      const v = key(p);
      acc[v] = (acc[v] || 0) + 1;
      return acc;
    }, {});
  const subCounts = count((p) => p.subcategory || p.category);
  const brandCounts = count((p) => p.brand);
  return {
    subcategories: Object.entries(subCounts).map(([value, n]) => ({
      value,
      label: subNames[value] || getCategory(value)?.name || value,
      count: n,
    })),
    brands: Object.entries(brandCounts)
      .map(([value, n]) => ({ value, label: getBrand(value)?.name || value, count: n }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  };
}

/**
 * Client-side product listing: filters, sorting, search and load-more.
 * Filter state lives in the URL (?q=&brand=&cat=&price=&sort=) so it is
 * shareable; canonical tags on the page keep these URLs out of the index.
 */
export default function ProductListing({ products }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filters = {
    q: sp.get("q") || "",
    subcategories: listParam(sp, "cat"),
    brands: listParam(sp, "brand"),
    price: sp.get("price") || "",
    sort: sp.get("sort") || "popular",
  };

  const facets = useMemo(() => buildFacets(products), [products]);
  const results = useMemo(
    () => filterAndSort(products, filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [products, sp]
  );

  useEffect(() => {
    if (!drawer) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const update = (patch) => {
    const next = { ...filters, ...patch };
    const params = new URLSearchParams();
    if (next.q) params.set("q", next.q);
    if (next.subcategories.length) params.set("cat", next.subcategories.join(","));
    if (next.brands.length) params.set("brand", next.brands.join(","));
    if (next.price) params.set("price", next.price);
    if (next.sort && next.sort !== "popular") params.set("sort", next.sort);
    const qs = params.toString();
    setVisible(PAGE_SIZE);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const clear = () => update({ subcategories: [], brands: [], price: "", q: "" });

  const shown = results.slice(0, visible);

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <ProductFilters facets={facets} filters={filters} onChange={update} onClear={clear} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] text-muted" aria-live="polite">
            {filters.q ? (
              <>
                <strong className="text-ink">{results.length}</strong> results for “{filters.q}”
                <button type="button" onClick={() => update({ q: "" })} className="ml-2 inline-flex items-center gap-1 align-middle text-sm font-semibold text-navy hover:text-brand-dark">
                  <X className="size-3.5" aria-hidden /> Clear search
                </button>
              </>
            ) : (
              <>
                Showing <strong className="text-ink">{results.length}</strong> {results.length === 1 ? "product" : "products"}
              </>
            )}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawer(true)} className="btn btn-outline btn-sm lg:hidden">
              <SlidersHorizontal className="size-4" aria-hidden /> Filters
            </button>
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <select
              id="sort"
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="h-10 rounded-lg border border-line bg-white pl-3 pr-8 text-sm font-medium text-ink focus:border-navy focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  Sort: {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {shown.length ? (
          <>
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {shown.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} headingLevel="h2" />
                </li>
              ))}
            </ul>
            {visible < results.length && (
              <div className="mt-10 flex flex-col items-center gap-2">
                <p className="text-sm text-muted">
                  Showing {shown.length} of {results.length}
                </p>
                <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn btn-outline min-w-48">
                  Load more products
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="card flex flex-col items-center px-6 py-16 text-center">
            <SearchX className="size-10 text-muted" aria-hidden />
            <h2 className="mt-4 text-lg font-semibold">No products match these filters</h2>
            <p className="mt-1 max-w-sm text-sm text-muted">Try removing a filter or searching for something broader, like “bat” or “gloves”.</p>
            <button type="button" onClick={clear} className="btn btn-primary mt-6">
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div key="f-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-50 bg-navy-deep/60 lg:hidden" aria-hidden />
            <motion.div
              key="f-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl bg-white lg:hidden"
            >
              <div className="flex justify-end px-4 pt-3">
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-10 place-items-center rounded-lg hover:bg-surface">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-4">
                <ProductFilters facets={facets} filters={filters} onChange={update} onClear={clear} />
              </div>
              <div className="border-t border-line p-4">
                <button type="button" onClick={() => setDrawer(false)} className="btn btn-dark w-full">
                  Show {results.length} {results.length === 1 ? "product" : "products"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
