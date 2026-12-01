"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** false during SSR/hydration, true once the browser state (localStorage) is readable. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}
