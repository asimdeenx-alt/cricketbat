"use client";

import { apiRequest, isBackendConnected } from "@/lib/api/client";
import { SITE } from "@/lib/site";

/** Newsletter signup. Returns { delivered } — false in local mode. */
export async function subscribeNewsletter(email) {
  if (isBackendConnected) {
    await apiRequest("/newsletter", { method: "POST", body: { email } });
    return { delivered: true };
  }
  return { delivered: false };
}

/**
 * Contact form. With a backend the message is POSTed; otherwise we open
 * the visitor's email app with the message pre-filled, so it still reaches you.
 */
export async function sendContactMessage({ name, email, phone, subject, message }) {
  if (isBackendConnected) {
    await apiRequest("/contact", { method: "POST", body: { name, email, phone, subject, message } });
    return { via: "api" };
  }
  const body = `${message}\n\n— ${name}\n${email}${phone ? `\n${phone}` : ""}`;
  window.location.href = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { via: "email" };
}
