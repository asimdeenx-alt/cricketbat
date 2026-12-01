"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/store/cart";
import { cn } from "@/lib/format";

export default function QuantityControl({ value, onChange, label = "Quantity", size = "md", className }) {
  const btn = cn("grid place-items-center text-ink transition-colors hover:bg-surface disabled:opacity-40 disabled:hover:bg-transparent", size === "sm" ? "size-8" : "size-11");
  return (
    <div className={cn("inline-flex items-center rounded-lg border border-line bg-white", className)} role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <Minus className="size-4" aria-hidden />
      </button>
      <span className={cn("text-center font-semibold tabular-nums", size === "sm" ? "w-7 text-sm" : "w-10")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity">
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
