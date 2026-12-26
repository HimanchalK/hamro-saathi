// hooks/useActiveChildId.ts
// Responsibility: read the active child id without a hydration mismatch.
// Returns undefined during prerender/hydration, then the id, or null if no
// profile has been created on this device.

import { useSyncExternalStore } from "react";
import { getActiveChildId, subscribeToActiveChild } from "@/services/session";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  const unsubscribe = subscribeToActiveChild(onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    unsubscribe();
  };
}

export function useActiveChildId(): string | null | undefined {
  return useSyncExternalStore<string | null | undefined>(
    subscribe,
    getActiveChildId,
    () => undefined,
  );
}
