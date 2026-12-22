// services/privacy.ts
// Responsibility: erase everything saved about children on this device.
// Display choices (language, accessibility) say nothing about a child and stay.

import { setActiveChildId } from "@/services/session";

const KEEP = ["hamro:language", "hamro:accessibility"];
// "streak:" and "mood:" were written by the hackathon version
const PREFIXES = ["hamro:", "streak:", "mood:"];

export function deleteSavedData(): void {
  setActiveChildId(null);
  try {
    for (const key of Object.keys(window.localStorage)) {
      if (KEEP.includes(key)) continue;
      if (PREFIXES.some((prefix) => key.startsWith(prefix))) {
        window.localStorage.removeItem(key);
      }
    }
  } catch {
    // storage is blocked, so nothing was ever saved
  }
}
