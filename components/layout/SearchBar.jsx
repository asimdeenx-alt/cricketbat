"use client";

import { useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { getAllProducts, matchesQuery } from "@/lib/products";
import { formatPrice } from "@/lib/format";

/** Product search with instant suggestions. Enter opens /shop?q=… */
export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter((p) => matchesQuery(p, q))
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 6);
  }, [query]);

  const showList = focused && query.trim().length >= 2;

  const reset = () => {
    setQuery("");
    setActive(-1);
    setFocused(false);
    inputRef.current?.blur();
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (active >= 0 && results[active]) {
      router.push(`/product/${results[active].slug}`);
    } else if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    }
    reset();
  };

  const onKeyDown = (e) => {
    if (!showList) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(-1, i - 1));
    } else if (e.key === "Escape") {
      reset();
    }
  };

  return (
    <form role="search" onSubmit={onSubmit} className="relative w-full">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search cricket bats and equipment
      </label>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted" aria-hidden />
      <input
        ref={inputRef}
        id={`${listId}-input`}
        type="search"
        autoComplete="off"
        placeholder="Search bats, gloves, kits…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(-1);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        className="h-11 w-full rounded-lg border border-transparent bg-white pl-10 pr-10 text-[15px] text-ink placeholder:text-muted focus:border-brand focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded text-muted hover:text-ink"
        >
          <X className="size-4" aria-hidden />
        </button>
      )}

      {showList && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl bg-white text-ink shadow-lift ring-1 ring-black/5">
          {results.length ? (
            <ul id={listId} role="listbox" className="max-h-96 overflow-y-auto py-1.5">
              {results.map((p, i) => (
                <li key={p.slug} id={`${listId}-${i}`} role="option" aria-selected={active === i}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={reset}
                    className={`flex items-center gap-3 px-3.5 py-2.5 ${active === i ? "bg-surface" : "hover:bg-surface"}`}
                  >
                    <span className="size-10 shrink-0 rounded-md bg-placeholder" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{p.name}</span>
                      <span className="block truncate text-xs text-muted">{p.short}</span>
                    </span>
                    <span className="text-sm font-semibold">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p id={listId} className="px-4 py-3.5 text-sm text-muted">
              No products match “{query.trim()}”. Try “bat”, “gloves” or “kit”.
            </p>
          )}
          <button type="submit" className="block w-full border-t border-line px-4 py-3 text-left text-sm font-semibold text-navy hover:bg-surface">
            See all results for “{query.trim()}”
          </button>
        </div>
      )}
    </form>
  );
}
