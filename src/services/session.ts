// services/session.ts
// Responsibility: which child profile is active on this device.

import { removeKey } from "@/lib/storage";

const KEY = "childId";
const listeners = new Set<() => void>();

export function subscribeToActiveChild(notify: () => void): () => void {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

// Stored as a plain string (not JSON) under the app's original key.
export function getActiveChildId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function setActiveChildId(childId: string | null): void {
  if (childId === null) {
    // Listeners are not told: clearing is always followed by leaving the page,
    // and telling a page that is about to close would send it to onboarding.
    removeKey(KEY);
    return;
  }
  try {
    window.localStorage.setItem(KEY, childId);
  } catch (error) {
    console.error("Could not save the active child", error);
  }
  // the browser's `storage` event only reaches other tabs
  listeners.forEach((notify) => notify());
}
