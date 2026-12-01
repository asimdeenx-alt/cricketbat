"use client";

import { useState } from "react";
import { Tag, X } from "lucide-react";
import { cartActions } from "@/lib/store/cart";
import { COUPONS } from "@/lib/coupons";

export default function CouponField({ couponCode, couponResult }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState(null);

  // No <form> here: this field also sits inside the checkout form, and nested forms are invalid.
  const apply = () => {
    if (!code.trim()) return;
    const res = cartActions.applyCoupon(code);
    setMessage({ ok: res.ok, text: res.message });
    if (res.ok) setCode("");
  };

  if (couponCode) {
    return (
      <div className="rounded-lg border border-dashed border-success/50 bg-success/5 px-3.5 py-3">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-success">
            <Tag className="size-4" aria-hidden /> {couponCode}
          </p>
          <button
            type="button"
            onClick={() => {
              cartActions.removeCoupon();
              setMessage(null);
            }}
            className="flex items-center gap-1 text-sm font-medium text-muted hover:text-danger"
          >
            <X className="size-3.5" aria-hidden /> Remove
          </button>
        </div>
        {couponResult && !couponResult.ok && <p className="mt-1.5 text-sm text-danger">{couponResult.message}</p>}
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <label htmlFor="coupon" className="sr-only">
          Coupon code
        </label>
        <input
          id="coupon"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              apply();
            }
          }}
          placeholder="Coupon code"
          className="field h-11 flex-1 uppercase"
          aria-describedby="coupon-msg"
        />
        <button type="button" onClick={apply} className="btn btn-outline h-11 py-0">
          Apply
        </button>
      </div>
      <p id="coupon-msg" aria-live="polite" className={`mt-1.5 text-sm ${message?.ok ? "text-success" : "text-danger"}`}>
        {message?.text}
      </p>
      <details className="mt-1 text-sm">
        <summary className="cursor-pointer font-medium text-navy">View available coupons</summary>
        <ul className="mt-2 space-y-2">
          {COUPONS.map((c) => (
            <li key={c.code} className="flex items-center justify-between gap-3 rounded-lg bg-surface px-3 py-2">
              <span>
                <strong className="font-semibold">{c.code}</strong>
                <span className="block text-[13px] text-muted">{c.description}</span>
              </span>
              <button type="button" onClick={() => setCode(c.code)} className="text-sm font-semibold text-brand-dark hover:underline">
                Use
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
