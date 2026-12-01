/**
 * Tiny persistent store backed by localStorage, read through
 * React's useSyncExternalStore. The server snapshot is always the
 * initial value, so there are no hydration mismatches.
 */
export function createPersistentStore(key, initial) {
  let state = initial;
  let loaded = false;
  const listeners = new Set();

  const emit = () => listeners.forEach((l) => l());

  function load() {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) state = JSON.parse(raw);
    } catch {
      state = initial;
    }
  }

  return {
    getSnapshot() {
      load();
      return state;
    },
    getServerSnapshot() {
      return initial;
    },
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e) => {
        if (e.key !== key) return;
        try {
          state = e.newValue ? JSON.parse(e.newValue) : initial;
        } catch {
          state = initial;
        }
        emit();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    get() {
      load();
      return state;
    },
    set(updater) {
      load();
      state = typeof updater === "function" ? updater(state) : updater;
      try {
        window.localStorage.setItem(key, JSON.stringify(state));
      } catch {
        /* storage full or blocked: keep in-memory state */
      }
      emit();
    },
  };
}

/** Non-persistent store for UI state (e.g. cart drawer open). */
export function createMemoryStore(initial) {
  let state = initial;
  const listeners = new Set();
  return {
    getSnapshot: () => state,
    getServerSnapshot: () => initial,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    set(updater) {
      state = typeof updater === "function" ? updater(state) : updater;
      listeners.forEach((l) => l());
    },
  };
}
