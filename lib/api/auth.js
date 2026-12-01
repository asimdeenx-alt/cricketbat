"use client";

import { useSyncExternalStore } from "react";
import { createPersistentStore } from "@/lib/store/createStore";
import { apiRequest, isBackendConnected } from "@/lib/api/client";

/**
 * Authentication service.
 * Local mode keeps a profile (name, email, phone — never a password) in this
 * browser so the account pages work end to end. Connect a backend via
 * NEXT_PUBLIC_API_URL for real, secure authentication.
 */
const sessionStore = createPersistentStore("cbp:session:v1", null);
const profilesStore = createPersistentStore("cbp:profiles:v1", {});

export const useSession = () =>
  useSyncExternalStore(sessionStore.subscribe, sessionStore.getSnapshot, sessionStore.getServerSnapshot);

const clean = (email) => String(email).trim().toLowerCase();

export async function register({ name, email, phone, password }) {
  if (isBackendConnected) {
    const { user } = await apiRequest("/auth/register", { method: "POST", body: { name, email, phone, password } });
    sessionStore.set(user);
    return user;
  }
  const key = clean(email);
  if (profilesStore.get()[key]) throw new Error("An account with this email already exists. Log in instead.");
  const user = { name: name.trim(), email: key, phone: phone?.trim() || "", createdAt: new Date().toISOString() };
  profilesStore.set((p) => ({ ...p, [key]: user }));
  sessionStore.set(user);
  return user;
}

export async function login({ email, password }) {
  if (isBackendConnected) {
    const { user } = await apiRequest("/auth/login", { method: "POST", body: { email, password } });
    sessionStore.set(user);
    return user;
  }
  const user = profilesStore.get()[clean(email)];
  if (!user) throw new Error("No account found for this email. Create an account first.");
  sessionStore.set(user);
  return user;
}

export async function logout() {
  if (isBackendConnected) await apiRequest("/auth/logout", { method: "POST" }).catch(() => {});
  sessionStore.set(null);
}

export async function updateProfile(changes) {
  const current = sessionStore.get();
  if (!current) throw new Error("You're not logged in.");
  const user = { ...current, ...changes, email: current.email };
  if (!isBackendConnected) profilesStore.set((p) => ({ ...p, [user.email]: user }));
  sessionStore.set(user);
  return user;
}
