"use client";

import { useSyncExternalStore } from "react";
import { createPersistentStore } from "@/lib/store/createStore";
import { apiRequest, isBackendConnected } from "@/lib/api/client";

/**
 * Order service.
 * Without a backend, orders are saved in this browser with
 * paymentStatus "not_processed" — no payment is taken and nothing is shipped.
 * With a backend, POST /orders should create the order and return the
 * payment gateway session for the selected method.
 */
const ordersStore = createPersistentStore("cbp:orders:v1", []);

export const ORDER_STEPS = [
  { key: "placed", label: "Order placed" },
  { key: "confirmed", label: "Payment confirmed" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

export const useLocalOrders = () =>
  useSyncExternalStore(ordersStore.subscribe, ordersStore.getSnapshot, ordersStore.getServerSnapshot);

const newOrderId = () =>
  `ZSI${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

export async function createOrder(payload) {
  if (isBackendConnected) return apiRequest("/orders", { method: "POST", body: payload });
  const order = {
    ...payload,
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    status: "placed",
    paymentStatus: "not_processed",
  };
  ordersStore.set((list) => [order, ...list]);
  return order;
}

export function getLocalOrder(id) {
  return ordersStore.get().find((o) => o.id === String(id).trim().toUpperCase()) || null;
}

export async function trackOrder(id, contact) {
  if (isBackendConnected) return apiRequest(`/orders/${encodeURIComponent(id)}?contact=${encodeURIComponent(contact)}`);
  const order = getLocalOrder(id);
  if (!order) return null;
  const c = String(contact).trim().toLowerCase();
  const digits = (s) => s.replace(/\D/g, "").slice(-10);
  const emailMatch = order.customer.email.toLowerCase() === c;
  const phoneMatch = digits(c).length === 10 && digits(order.customer.phone) === digits(c);
  return emailMatch || phoneMatch ? order : null;
}
