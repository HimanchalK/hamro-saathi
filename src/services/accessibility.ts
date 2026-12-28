// services/accessibility.ts
// Responsibility: persists accessibility preferences in localStorage and
// applies them to <html> as data attributes / classes so global CSS can
// react. The service is backend-agnostic and runs only in the browser.

import { readJSON, writeJSON } from "@/lib/storage";
import type { AccessibilitySettings } from "@/types";

const STORAGE_KEY = "hamro:accessibility";

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  calmMode: false,
  dyslexiaFont: false,
  colorblindMode: false,
  largeText: false,
  reduceMotion: false,
  muteSounds: false,
  highContrast: false,
  darkMode: false,
};

function applySettings(settings: AccessibilitySettings): void {
  if (typeof document === "undefined") return;
  for (const key of Object.keys(DEFAULT_ACCESSIBILITY) as (keyof AccessibilitySettings)[]) {
    // calmMode -> data-calm-mode
    const name = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    document.documentElement.setAttribute(`data-${name}`, settings[key] ? "on" : "off");
  }
}

export function getAccessibility(): AccessibilitySettings {
  return {
    ...DEFAULT_ACCESSIBILITY,
    ...readJSON<Partial<AccessibilitySettings>>(STORAGE_KEY, {}),
  };
}

export function setAccessibility(
  settings: AccessibilitySettings,
): AccessibilitySettings {
  writeJSON(STORAGE_KEY, settings);
  applySettings(settings);
  return settings;
}
