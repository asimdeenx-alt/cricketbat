/**
 * Backend integration point.
 *
 * Set NEXT_PUBLIC_API_URL to your API base URL to switch auth, orders,
 * newsletter and contact from "local mode" (this browser only) to your
 * real backend. Each service in lib/api/ already calls apiRequest()
 * when a backend is configured — implement the matching endpoints:
 *
 *   POST /auth/register   POST /auth/login   POST /auth/logout
 *   POST /orders          GET  /orders       GET  /orders/:id
 *   POST /newsletter      POST /contact
 *
 * Payments: integrate your gateway (Razorpay, Cashfree, Stripe…) in the
 * POST /orders flow. The frontend never marks an order as paid by itself.
 */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export const isBackendConnected = Boolean(API_BASE_URL);

export async function apiRequest(path, { method = "GET", body } = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
