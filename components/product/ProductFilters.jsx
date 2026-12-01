"use client";

import { PRICE_RANGES } from "@/lib/products";
import { cn } from "@/lib/format";

function Group({ title, children }) {
  return (
    <fieldset className="border-b border-line py-5 first:pt-0 last:border-0">
      <legend className="mb-3 text-[15px] font-semibold text-ink">{title}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

function Option({ type = "checkbox", name, checked, onChange, label, count }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-md py-1.5 text-[15px] text-ink/85 hover:text-ink">
      <input type={type} name={name} checked={checked} onChange={onChange} className="size-[18px] shrink-0 accent-[#06152D]" />
      <span className="flex-1">{label}</span>
      {count != null && <span className="text-[13px] text-muted">{count}</span>}
    </label>
  );
}

/**
 * Filter sidebar. Fully controlled: receives the current filter state and
 * facet counts, and reports changes through `onChange(patch)`.
 */
export default function ProductFilters({ facets, filters, onChange, onClear, className }) {
  const toggle = (key, value) => {
    const list = filters[key];
    onChange({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
  };
  const active = filters.subcategories.length + filters.brands.length + (filters.price ? 1 : 0);

  return (
    <div className={cn(className)}>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Filters</h2>
        {active > 0 && (
          <button type="button" onClick={onClear} className="text-sm font-semibold text-navy underline decoration-brand decoration-2 underline-offset-4">
            Clear all ({active})
          </button>
        )}
      </div>

      {facets.subcategories.length > 1 && (
        <Group title="Category">
          {facets.subcategories.map((s) => (
            <Option
              key={s.value}
              label={s.label}
              count={s.count}
              checked={filters.subcategories.includes(s.value)}
              onChange={() => toggle("subcategories", s.value)}
            />
          ))}
        </Group>
      )}

      <Group title="Price">
        <Option type="radio" name="price" label="Any price" checked={!filters.price} onChange={() => onChange({ price: "" })} />
        {PRICE_RANGES.map((r) => (
          <Option key={r.value} type="radio" name="price" label={r.label} checked={filters.price === r.value} onChange={() => onChange({ price: r.value })} />
        ))}
      </Group>

      {facets.brands.length > 1 && (
        <Group title="Brand">
          {facets.brands.map((b) => (
            <Option key={b.value} label={b.label} count={b.count} checked={filters.brands.includes(b.value)} onChange={() => toggle("brands", b.value)} />
          ))}
        </Group>
      )}
    </div>
  );
}
