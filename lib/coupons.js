/**
 * Coupon rules. In production, validate coupons on the server too —
 * this client-side copy only drives the UI.
 *
 * type: "percent" | "flat"
 */
export const COUPONS = [
  { code: "WELCOME10", type: "percent", value: 10, maxDiscount: 1500, minSubtotal: 1999, description: "10% off your first order (up to ₹1,500)" },
  { code: "FLAT500", type: "flat", value: 500, minSubtotal: 4999, description: "₹500 off orders above ₹4,999" },
  { code: "WILLOW15", type: "percent", value: 15, maxDiscount: 3000, minSubtotal: 9999, description: "15% off orders above ₹9,999 (up to ₹3,000)" },
];

export function findCoupon(code) {
  return COUPONS.find((c) => c.code === String(code || "").trim().toUpperCase()) || null;
}

/** Returns { ok, discount, coupon, message } */
export function evaluateCoupon(code, subtotal) {
  const coupon = findCoupon(code);
  if (!coupon) return { ok: false, discount: 0, coupon: null, message: "This coupon code isn't valid." };
  if (subtotal < coupon.minSubtotal) {
    return {
      ok: false,
      discount: 0,
      coupon,
      message: `Add items worth ₹${(coupon.minSubtotal - subtotal).toLocaleString("en-IN")} more to use ${coupon.code}.`,
    };
  }
  const raw = coupon.type === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
  const discount = Math.round(Math.min(raw, coupon.maxDiscount ?? Infinity, subtotal));
  return { ok: true, discount, coupon, message: `${coupon.code} applied.` };
}
