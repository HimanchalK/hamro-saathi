// services/privacy.ts
// Responsibility: erase everything saved about children on this device.
// Display choices (language, accessibility) say nothing about a child and stay.

import { removeKey } from "@/lib/storage";
import { setActiveChildId } from "@/services/session";

const KEEP = ["hamro:language", "hamro:accessibility"];
// "streak:" and "mood:" were written by the hackathon version
const PREFIXES = ["hamro:", "streak:", "mood:"];

function removeKeys(matches: (key: string) => boolean): void {
  try {
    Object.keys(window.localStorage).filter(matches).forEach(removeKey);
  } catch {
    // storage is blocked, so nothing was ever saved
  }
}

export function deleteSavedData(): void {
  setActiveChildId(null);
  removeKeys(
    (key) =>
      !KEEP.includes(key) && PREFIXES.some((prefix) => key.startsWith(prefix)),
  );
}

// Earlier versions saved the child's last mood answer. It is no longer kept.
export function forgetMoods(): void {
  removeKeys((key) => key.startsWith("hamro:mood:") || key.startsWith("mood:"));
}
